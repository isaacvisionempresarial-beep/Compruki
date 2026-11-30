"use server";

import { revalidatePath } from "next/cache";
import { isFollowupStageId } from "@/lib/crm-pipeline";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import {
  assignConversation,
  countInboxOpsPressure,
  countInboxUnreadConversations,
  getInboxConversation,
  listInboxConversations,
  listInboxConversationsByPhones,
  listInboxConversationsForPressure,
  listInboxMessages,
  markAllInboxRead,
  markConversationRead,
  mergeInboxConversationLists,
  openConversationByPhone,
  probeInboxTables,
  sendInboxTemplate,
  sendInboxText,
  signalWhatsAppReadReceipt,
  updateConversationContactName,
  updateConversationPipeline,
  type InboxConversation,
  type InboxMessage,
  type InboxPressureFilter,
} from "@/server/whatsapp-inbox";
import {
  ensureQuickReplySeeds,
  listTenantQuickReplies,
} from "@/server/tenant-quick-replies";
import {
  indexOpenFollowupChipsByPhone,
  missingCrmPhonesNotInList,
  normalizeCrmPhone,
  openFollowupChipsForPhone,
  recentOrdersForPhone,
  type PhoneFollowupChip,
  type PhoneOrderChip,
} from "@/lib/crm-contacts";
import { listOrders } from "@/server/order-store";
import {
  advancePipelineOnOperatorOutbound,
  countOpenFollowupOps,
  createFollowup,
  listOpenFollowups,
  moveFollowupStage,
  resolveFollowup,
  updateFollowupMeta,
  type FollowupPriority,
} from "@/server/followups";
import { listTeamMembers } from "@/server/team";
import { metaWaConfigured, requireMetaWaEnv } from "@/server/whatsapp/env";
import { listWhatsAppTemplates } from "@/server/whatsapp/meta-client";

export type InboxAssignee = {
  userId: string;
  name: string;
  email: string;
};

export type InboxTemplateOption = {
  name: string;
  language: string;
  status: string;
  category: string;
  body: string;
};

/** Badges de filtros Inbox con verdad de servidor (home / deep-link). */
export type InboxFilterBadgeCounts = {
  mine: number;
  unassigned: number;
  unread: number;
  awaiting: number;
  urgent: number;
  template: number;
  bot: number;
  crm: number;
  overdue: number;
  crmhigh: number;
  crmmine: number;
  crmtoday: number;
};

const PRESSURE_FILTERS = new Set<string>([
  "mine",
  "unassigned",
  "unread",
  "awaiting",
  "urgent",
  "template",
  "bot",
]);

function emptyFilterBadges(): InboxFilterBadgeCounts {
  return {
    mine: 0,
    unassigned: 0,
    unread: 0,
    awaiting: 0,
    urgent: 0,
    template: 0,
    bot: 0,
    crm: 0,
    overdue: 0,
    crmhigh: 0,
    crmmine: 0,
    crmtoday: 0,
  };
}

export type InboxActionState = {
  error: string | null;
  ok: string | null;
  draft: string | null;
  conversations: InboxConversation[];
  activeId: string | null;
  messages: InboxMessage[];
  activeOrders: PhoneOrderChip[];
  activeOrderExtra: number;
  activeFollowup: PhoneFollowupChip | null;
  /** Abiertos del celular activo (urgentes primero) para ciclar en la franja. */
  activeFollowups: PhoneFollowupChip[];
  /** Seguimiento CRM abierto por id de conversación (triage en lista). */
  crmById: Record<string, PhoneFollowupChip>;
};

function emptyInboxAction(error: string): InboxActionState {
  return {
    error,
    ok: null,
    draft: null,
    conversations: [],
    activeId: null,
    messages: [],
    activeOrders: [],
    activeOrderExtra: 0,
    activeFollowup: null,
    activeFollowups: [],
    crmById: {},
  };
}

async function contextForActivePhone(
  phone: string,
  followups: Parameters<typeof openFollowupChipsForPhone>[0],
) {
  if (normalizeCrmPhone(phone).length !== 10) {
    return {
      shown: [] as PhoneOrderChip[],
      extra: 0,
      followups: [] as PhoneFollowupChip[],
    };
  }
  const orders = await listOrders();
  const phoneOrders = recentOrdersForPhone(orders, phone);
  const chips = openFollowupChipsForPhone(followups, phone);
  return {
    shown: phoneOrders.shown,
    extra: phoneOrders.extra,
    followups: chips,
  };
}

async function requireWhatsAppAccess() {
  const access = await assertPanelAccess();
  if (!access) return null;
  if (!hasPermission(access, "whatsapp_manage")) return null;
  return access;
}

async function pack(
  tenantId: string,
  activeId: string | null,
  opts?: { pressureFilter?: InboxPressureFilter | null; actorUserId?: string },
): Promise<Omit<InboxActionState, "error" | "ok">> {
  const pressureFilter = opts?.pressureFilter ?? null;
  const actorUserId = opts?.actorUserId ?? "";
  const [recentConversations, followups, pressureRows] = await Promise.all([
    listInboxConversations(tenantId),
    listOpenFollowups(400).catch(() => []),
    pressureFilter
      ? listInboxConversationsForPressure(tenantId, pressureFilter, actorUserId, 80).catch(() => [])
      : Promise.resolve([] as InboxConversation[]),
  ]);
  const chipsByPhone = indexOpenFollowupChipsByPhone(followups);
  const missingPhones = missingCrmPhonesNotInList(
    chipsByPhone,
    recentConversations.map((item) => item.phone),
    80,
  );
  const pinnedConversations =
    missingPhones.length > 0
      ? await listInboxConversationsByPhones(tenantId, missingPhones).catch(() => [])
      : [];
  let conversations = mergeInboxConversationLists(
    mergeInboxConversationLists(recentConversations, pressureRows),
    pinnedConversations,
  );
  if (activeId && !conversations.some((item) => item.id === activeId)) {
    const orphan = await getInboxConversation(tenantId, activeId).catch(() => null);
    if (orphan) conversations = mergeInboxConversationLists([orphan], conversations);
  }
  const crmById: Record<string, PhoneFollowupChip> = {};
  for (const item of conversations) {
    const chip = chipsByPhone[normalizeCrmPhone(item.phone)];
    if (chip) crmById[item.id] = chip;
  }
  const selected =
    (activeId && conversations.find((item) => item.id === activeId)?.id) ||
    conversations[0]?.id ||
    null;
  const activePhone = selected ? conversations.find((item) => item.id === selected)?.phone ?? "" : "";
  const [messages, phoneContext] = await Promise.all([
    selected ? listInboxMessages(tenantId, selected) : Promise.resolve([] as InboxMessage[]),
    activePhone
      ? contextForActivePhone(activePhone, followups)
      : Promise.resolve({
          shown: [] as PhoneOrderChip[],
          extra: 0,
          followups: [] as PhoneFollowupChip[],
        }),
  ]);
  if (selected) await markConversationRead(tenantId, selected).catch(() => undefined);
  return {
    // Refleja el leído al instante (mark ocurre después del list).
    conversations: selected
      ? conversations.map((item) =>
          item.id === selected ? { ...item, unreadCount: 0 } : item,
        )
      : conversations,
    activeId: selected,
    messages,
    activeOrders: phoneContext.shown,
    activeOrderExtra: phoneContext.extra,
    activeFollowup: phoneContext.followups[0] ?? null,
    activeFollowups: phoneContext.followups,
    crmById,
    draft: null,
  };
}

export async function loadInboxPanelData(opts?: {
  activeId?: string | null;
  phone?: string | null;
  contactName?: string | null;
  filter?: string | null;
}) {
  const access = await requireWhatsAppAccess();
  if (!access) {
    return {
      canManage: false,
      tableReady: false,
      conversations: [] as InboxConversation[],
      activeId: null as string | null,
      messages: [] as InboxMessage[],
      assignees: [] as InboxAssignee[],
      templates: [] as InboxTemplateOption[],
      actorUserId: "",
      roleLabel: "",
      businessPhoneLabel: "",
      bootError: null as string | null,
      activeOrders: [] as PhoneOrderChip[],
      activeOrderExtra: 0,
      activeFollowup: null as PhoneFollowupChip | null,
      activeFollowups: [] as PhoneFollowupChip[],
      crmById: {} as Record<string, PhoneFollowupChip>,
      filterBadges: emptyFilterBadges(),
      quickReplies: [] as Awaited<ReturnType<typeof listTenantQuickReplies>>,
    };
  }
  const tableReady = await probeInboxTables();
  if (!tableReady) {
    return {
      canManage: true,
      tableReady: false,
      conversations: [],
      activeId: null,
      messages: [],
      assignees: [],
      templates: [],
      actorUserId: access.user.id,
      roleLabel: access.roleLabel,
      businessPhoneLabel: "",
      bootError: null,
      activeOrders: [],
      activeOrderExtra: 0,
      activeFollowup: null,
      activeFollowups: [],
      crmById: {},
      filterBadges: emptyFilterBadges(),
      quickReplies: [],
    };
  }

  let bootError: string | null = null;
  let preferredId = opts?.activeId ?? null;
  const phoneRaw = opts?.phone?.trim() || "";
  if (phoneRaw) {
    try {
      const opened = await openConversationByPhone(
        access.tenantId,
        phoneRaw,
        opts?.contactName?.trim() || "",
      );
      preferredId = opened.id;
    } catch (error) {
      bootError = error instanceof Error ? error.message : "No se pudo abrir el chat.";
    }
  }

  const filterRaw = (opts?.filter ?? "").trim().toLowerCase();
  const pressureFilter = PRESSURE_FILTERS.has(filterRaw)
    ? (filterRaw as InboxPressureFilter)
    : null;

  const { resolveBusinessPhoneLabel } = await import("@/server/whatsapp/connection");
  await ensureQuickReplySeeds(access.tenantId).catch(() => 0);
  const [data, members, templates, businessPhoneLabel, waPressure, unreadChats, crmOps, quickReplies] =
    await Promise.all([
      pack(access.tenantId, preferredId, {
        pressureFilter,
        actorUserId: access.user.id,
      }),
      listTeamMembers(access.tenantId).catch(() => []),
      loadApprovedTemplates(),
      resolveBusinessPhoneLabel(access.tenantId).catch(() => ""),
      countInboxOpsPressure(access.tenantId, access.user.id).catch(() => null),
      countInboxUnreadConversations(access.tenantId).catch(() => 0),
      countOpenFollowupOps(access.user.id).catch(() => null),
      listTenantQuickReplies(access.tenantId).catch(() => []),
    ]);
  const assignees: InboxAssignee[] = members.map((member) => ({
    userId: member.userId,
    name: member.name,
    email: member.email,
  }));
  const filterBadges: InboxFilterBadgeCounts = {
    mine: waPressure?.myChats ?? 0,
    unassigned: waPressure?.freeChats ?? 0,
    unread: unreadChats,
    awaiting: waPressure?.awaitingReply ?? 0,
    urgent: waPressure?.urgentWindow ?? 0,
    template: waPressure?.needsTemplate ?? 0,
    bot: waPressure?.botQueue ?? 0,
    crm: crmOps?.open ?? 0,
    overdue: crmOps?.overdue ?? 0,
    crmhigh: crmOps?.high ?? 0,
    crmmine: crmOps?.mine ?? 0,
    crmtoday: crmOps?.today ?? 0,
  };
  return {
    canManage: true,
    tableReady: true,
    roleLabel: access.roleLabel,
    actorUserId: access.user.id,
    assignees,
    templates,
    businessPhoneLabel,
    bootError,
    filterBadges,
    quickReplies,
    ...data,
  };
}

function templateLanguageRank(language: string) {
  const lang = language.toLowerCase();
  if (lang === "es" || lang === "es_co") return 0;
  if (lang.startsWith("es")) return 1;
  return 2;
}

async function loadApprovedTemplates(): Promise<InboxTemplateOption[]> {
  if (!metaWaConfigured()) return [];
  try {
    const env = requireMetaWaEnv();
    if (!env.businessAccountId) return [];
    const rows = await listWhatsAppTemplates(env);
    return rows
      .filter((row) => row.name && row.language)
      .filter((row) => {
        const status = String(row.status || "").toUpperCase();
        return !status || status === "APPROVED";
      })
      .map((row) => ({
        name: String(row.name),
        language: String(row.language),
        status: String(row.status || "APPROVED"),
        category: String(row.category || ""),
        body: String(row.body || ""),
      }))
      .sort((a, b) => {
        const lang = templateLanguageRank(a.language) - templateLanguageRank(b.language);
        if (lang !== 0) return lang;
        if (a.name === "hello_world" && b.name !== "hello_world") return 1;
        if (b.name === "hello_world" && a.name !== "hello_world") return -1;
        return a.name.localeCompare(b.name);
      })
      .slice(0, 40);
  } catch {
    return [];
  }
}

export async function selectInboxConversationAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const activeId = String(formData.get("conversationId") || "") || null;
  const data = await pack(access.tenantId, activeId);
  return { error: null, ok: null, ...data };
}

/** «Escribiendo…» en el celular del cliente (throttled desde el composer). */
export async function signalInboxTypingAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  if (!conversationId) return emptyInboxAction("Falta la conversación.");
  await signalWhatsAppReadReceipt(access.tenantId, conversationId, { typing: true });
  return {
    error: null,
    ok: null,
    draft: null,
    conversations: [],
    activeId: null,
    messages: [],
    activeOrders: [],
    activeOrderExtra: 0,
    activeFollowup: null,
    activeFollowups: [],
    crmById: {},
  };
}

export async function resolveInboxFollowupAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  const followupId = String(formData.get("followupId") || "");
  const statusRaw = String(formData.get("status") || "done").trim();
  const status = statusRaw === "dismissed" ? "dismissed" : "done";
  if (!followupId) return emptyInboxAction("Falta el seguimiento.");
  try {
    const result = await resolveFollowup({
      id: followupId,
      status,
      resolvedBy: access.actorName,
    });
    if (result.error) {
      const data = await pack(access.tenantId, conversationId || null);
      return { ...data, error: result.error, ok: null, draft: null };
    }
    revalidatePath("/panel/inbox");
    revalidatePath("/panel/clientes");
    revalidatePath("/panel");
    const data = await pack(access.tenantId, conversationId || null);
    return {
      ...data,
      error: null,
      ok: status === "done" ? "Seguimiento marcado como hecho." : "Seguimiento descartado.",
      draft: null,
    };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      ...data,
      error: error instanceof Error ? error.message : "No se pudo cerrar el seguimiento.",
      ok: null,
      draft: null,
    };
  }
}

function readInboxFollowupPriority(raw: string): FollowupPriority {
  if (raw === "low" || raw === "high") return raw;
  return "normal";
}

export async function moveInboxFollowupStageAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  const followupId = String(formData.get("followupId") || "");
  const stageRaw = String(formData.get("stage") || "").trim();
  if (!followupId) return emptyInboxAction("Falta el seguimiento.");
  if (!isFollowupStageId(stageRaw)) return emptyInboxAction("Etapa no válida.");
  try {
    const result = await moveFollowupStage({ id: followupId, stage: stageRaw });
    if (result.error) {
      const data = await pack(access.tenantId, conversationId || null);
      return { ...data, error: result.error, ok: null, draft: null };
    }
    revalidatePath("/panel/inbox");
    revalidatePath("/panel/clientes");
    revalidatePath("/panel");
    const data = await pack(access.tenantId, conversationId || null);
    return {
      ...data,
      error: null,
      ok: result.syncWarning || "Etapa CRM actualizada.",
      draft: null,
    };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      ...data,
      error: error instanceof Error ? error.message : "No se pudo mover la etapa.",
      ok: null,
      draft: null,
    };
  }
}

function localDayIso(offsetDays = 0) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().slice(0, 10);
}

export async function updateInboxFollowupMetaAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  const followupId = String(formData.get("followupId") || "");
  const duePreset = String(formData.get("duePreset") || "").trim();
  const dueAtRaw = String(formData.get("dueAt") || "").trim();
  const priority = readInboxFollowupPriority(String(formData.get("priority") || "normal"));
  const assignedTo = String(formData.get("assignedTo") || "");
  if (!followupId) return emptyInboxAction("Falta el seguimiento.");
  const dueAt =
    duePreset === "today"
      ? localDayIso(0)
      : duePreset === "tomorrow"
        ? localDayIso(1)
        : duePreset === "plus2"
          ? localDayIso(2)
          : duePreset === "plus7"
            ? localDayIso(7)
            : duePreset === "clear"
              ? null
              : dueAtRaw || null;
  try {
    const result = await updateFollowupMeta({
      id: followupId,
      dueAt,
      priority,
      assignedTo,
    });
    if (result.error) {
      const data = await pack(access.tenantId, conversationId || null);
      return { ...data, error: result.error, ok: null, draft: null };
    }
    revalidatePath("/panel/inbox");
    revalidatePath("/panel/clientes");
    revalidatePath("/panel");
    const data = await pack(access.tenantId, conversationId || null);
    if (result.syncWarning) {
      return { ...data, error: null, ok: result.syncWarning, draft: null };
    }
    const ok =
      duePreset === "today"
        ? "Vence hoy."
        : duePreset === "tomorrow"
          ? "Vence mañana."
          : duePreset === "plus2"
            ? "Vence en 2 días."
            : duePreset === "plus7"
              ? "Vence en 7 días."
              : duePreset === "clear"
                ? "Sin fecha de vencimiento."
                : "Seguimiento actualizado.";
    return { ...data, error: null, ok, draft: null };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      ...data,
      error: error instanceof Error ? error.message : "No se pudo actualizar el seguimiento.",
      ok: null,
      draft: null,
    };
  }
}

export async function updateInboxFollowupNoteAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  const followupId = String(formData.get("followupId") || "");
  const note = String(formData.get("note") || "");
  if (!followupId) return emptyInboxAction("Falta el seguimiento.");
  try {
    const result = await updateFollowupMeta({ id: followupId, note });
    if (result.error) {
      const data = await pack(access.tenantId, conversationId || null);
      return { ...data, error: result.error, ok: null, draft: null };
    }
    revalidatePath("/panel/inbox");
    revalidatePath("/panel/clientes");
    revalidatePath("/panel");
    const data = await pack(access.tenantId, conversationId || null);
    return { ...data, error: null, ok: "Nota CRM actualizada.", draft: null };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      ...data,
      error: error instanceof Error ? error.message : "No se pudo actualizar la nota.",
      ok: null,
      draft: null,
    };
  }
}

export async function draftInboxReplyAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  if (!conversationId) return emptyInboxAction("Falta la conversación.");
  try {
    const { evaluateAgentPolicy } = await import("@/server/agent-policy");
    const { recordAgentRun } = await import("@/server/agent-runs");
    const policy = await evaluateAgentPolicy("AG-07");
    if (!policy.ok) {
      await recordAgentRun({
        agentId: "AG-07",
        status: "cancelled",
        summary: `Inbox borrador · ${policy.reason}`,
        createdBy: access.user.id,
        actorName: access.actorName,
      });
      const data = await pack(access.tenantId, conversationId);
      return { ...data, error: policy.reason, ok: null, draft: null };
    }

    const conversation = await getInboxConversation(access.tenantId, conversationId);
    if (!conversation) return emptyInboxAction("Conversación no encontrada.");
    const [messages, phoneOrders] = await Promise.all([
      listInboxMessages(access.tenantId, conversationId, 40),
      contextForActivePhone(conversation.phone, []),
    ]);
    const { generateInboxReplyDraft } = await import("@/server/agent-inbox-draft");
    const draft = await generateInboxReplyDraft({
      contactName: conversation.contactName,
      messages,
      orders: phoneOrders.shown,
      botQueue: conversation.botQueue,
    });
    await recordAgentRun({
      agentId: "AG-07",
      status: "succeeded",
      costEstimateCop: draft.costEstimateCop,
      summary: [
        `Inbox borrador (${draft.via})`,
        conversation.phone.slice(-4),
        draft.text.slice(0, 100),
        "no se envió",
      ].join(" · "),
      createdBy: access.user.id,
      actorName: access.actorName,
    });
    const data = await pack(access.tenantId, conversationId);
    return {
      ...data,
      error: null,
      ok:
        draft.via === "openai"
          ? "Borrador AG-07 listo (revisa antes de enviar)."
          : "Borrador AG-07 (plantilla). Revisa antes de enviar.",
      draft: draft.text,
    };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      ...data,
      error: error instanceof Error ? error.message : "No se pudo armar el borrador.",
      ok: null,
      draft: null,
    };
  }
}

export async function sendInboxMessageAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");

  const conversationId = String(formData.get("conversationId") || "");
  // Si hay hidden + botón submit, get() puede devolver el primero; preferimos el último.
  const modeParts = formData.getAll("mode").map((part) => String(part));
  const mode = modeParts[modeParts.length - 1] || "text";
  try {
    if (mode === "template") {
      await sendInboxTemplate({
        tenantId: access.tenantId,
        conversationId,
        templateName: String(formData.get("templateName") || ""),
        language: String(formData.get("language") || "es"),
        values: String(formData.get("templateValues") || "")
          .split("|")
          .map((part) => part.trim())
          .filter(Boolean),
        actorName: access.actorName,
      });
    } else {
      await sendInboxText({
        tenantId: access.tenantId,
        conversationId,
        body: String(formData.get("body") || ""),
        actorName: access.actorName,
      });
    }
    // Si nadie lo tenía, al responder queda en tu bandeja.
    const conversation = await getInboxConversation(access.tenantId, conversationId);
    if (conversation && !conversation.assignedTo && access.user.id) {
      await assignConversation(access.tenantId, conversationId, access.user.id).catch(() => undefined);
    }
    if (conversation?.phone) {
      await advancePipelineOnOperatorOutbound({
        tenantId: access.tenantId,
        phone: conversation.phone,
      }).catch(() => undefined);
    }
    revalidatePath("/panel/inbox");
    revalidatePath("/panel/clientes");
    const data = await pack(access.tenantId, conversationId);
    return { error: null, ok: "Mensaje enviado.", ...data };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      error: error instanceof Error ? error.message : "No se pudo enviar.",
      ok: null,
      ...data,
    };
  }
}

export async function assignInboxConversationAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  try {
    const assigned = await assignConversation(
      access.tenantId,
      conversationId,
      String(formData.get("assignedTo") || ""),
    );
    revalidatePath("/panel/inbox");
    revalidatePath("/panel/clientes");
    const data = await pack(access.tenantId, conversationId);
    return {
      error: null,
      ok:
        assigned.syncWarning ||
        "Responsable actualizado. En CRM solo se mueven seguimientos libres o del dueño anterior.",
      ...data,
    };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      error: error instanceof Error ? error.message : "No se pudo asignar.",
      ok: null,
      ...data,
    };
  }
}

/** Pausa el bot sin enviar mensaje (el asesor lee / responde). */
export async function takeOverInboxBotAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "").trim();
  if (!conversationId) return emptyInboxAction("Falta el chat.");
  try {
    const { markHumanTookOverWhatsApp } = await import("@/server/whatsapp-bot");
    await markHumanTookOverWhatsApp(access.tenantId, conversationId);
    if (!String(formData.get("skipAssign") || "")) {
      await assignConversation(access.tenantId, conversationId, access.user.id).catch(() => undefined);
    }
    revalidatePath("/panel/inbox");
    const filterRaw = String(formData.get("filter") || "").trim().toLowerCase();
    const pressureFilter = PRESSURE_FILTERS.has(filterRaw)
      ? (filterRaw as InboxPressureFilter)
      : null;
    const data = await pack(access.tenantId, conversationId, {
      pressureFilter,
      actorUserId: access.user.id,
    });
    return {
      error: null,
      ok: "Bot pausado. Este chat es tuyo; el bot ya no responde aquí.",
      ...data,
    };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId);
    return {
      error: error instanceof Error ? error.message.slice(0, 160) : "No se pudo tomar el chat.",
      ok: null,
      ...data,
    };
  }
}

export async function renameInboxContactAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  try {
    await updateConversationContactName(
      access.tenantId,
      conversationId,
      String(formData.get("contactName") || ""),
    );
    revalidatePath("/panel/inbox");
    const data = await pack(access.tenantId, conversationId);
    return { error: null, ok: "Nombre del contacto guardado.", ...data };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      error: error instanceof Error ? error.message : "No se pudo guardar el nombre.",
      ok: null,
      ...data,
    };
  }
}

export async function markAllInboxReadAction(
  _state: InboxActionState,
  _formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  try {
    const cleared = await markAllInboxRead(access.tenantId);
    revalidatePath("/panel/inbox");
    revalidatePath("/panel");
    const data = await pack(access.tenantId, null);
    return {
      error: null,
      ok: cleared > 0 ? `${cleared} chat(s) marcados como leídos.` : "No había no leídos.",
      ...data,
    };
  } catch (error) {
    const data = await pack(access.tenantId, null);
    return {
      error: error instanceof Error ? error.message : "No se pudo marcar leídos.",
      ok: null,
      ...data,
    };
  }
}

export async function updateInboxStageAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  const stage = String(formData.get("stage") || "");
  const statusRaw = String(formData.get("status") || "");
  if (!isFollowupStageId(stage)) {
    const data = await pack(access.tenantId, conversationId || null);
    return { error: "Etapa no válida.", ok: null, ...data };
  }
  try {
    const pipeline = await updateConversationPipeline(
      access.tenantId,
      conversationId,
      stage,
      statusRaw === "closed" || statusRaw === "pending" || statusRaw === "open" ? statusRaw : undefined,
    );
    revalidatePath("/panel/inbox");
    revalidatePath("/panel/clientes");
    const data = await pack(access.tenantId, conversationId);
    return {
      error: null,
      ok:
        pipeline.syncWarning ||
        "Pipeline actualizado. En CRM solo se mueven seguimientos que estaban en la misma etapa del chat.",
      ...data,
    };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      error: error instanceof Error ? error.message : "No se pudo actualizar.",
      ok: null,
      ...data,
    };
  }
}

export async function createFollowupFromInboxAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  const conversation = await getInboxConversation(access.tenantId, conversationId);
  if (!conversation) {
    const data = await pack(access.tenantId, null);
    return { error: "Conversación no encontrada.", ok: null, ...data };
  }
  const note = String(formData.get("note") || "").trim() || "Seguimiento desde Inbox WhatsApp";
  const duePreset = String(formData.get("duePreset") || "").trim();
  const dueAtRaw = String(formData.get("dueAt") || "").trim();
  const dueAt =
    duePreset === "today"
      ? localDayIso(0)
      : duePreset === "tomorrow"
        ? localDayIso(1)
        : duePreset === "plus2"
          ? localDayIso(2)
          : duePreset === "plus7"
            ? localDayIso(7)
            : dueAtRaw || null;
  const priority = readInboxFollowupPriority(String(formData.get("priority") || "normal"));
  const assignSelf = String(formData.get("assignSelf") || "") === "1";
  const localPhone =
    conversation.phone.startsWith("57") && conversation.phone.length === 12
      ? conversation.phone.slice(2)
      : conversation.phone;
  const phoneKey = normalizeCrmPhone(localPhone) || localPhone;
  const orders = await listOrders().catch(() => []);
  const latestOrder = recentOrdersForPhone(orders, conversation.phone).shown[0];
  const result = await createFollowup({
    phone: phoneKey,
    customerName: conversation.contactName || conversation.phone,
    orderNumber: latestOrder?.number || "",
    note,
    stage: conversation.pipelineStage,
    createdBy: access.actorName,
    dueAt,
    priority,
    assignedTo: assignSelf ? access.user.id : "",
  });
  const data = await pack(access.tenantId, conversationId);
  if (result.error) return { error: result.error, ok: null, ...data };
  revalidatePath("/panel/inbox");
  revalidatePath("/panel/clientes");
  if (result.syncWarning) {
    return { error: null, ok: result.syncWarning, ...data };
  }
  const ok =
    duePreset === "tomorrow"
      ? "Seguimiento creado · vence mañana."
      : duePreset === "today"
        ? "Seguimiento creado · vence hoy."
        : duePreset === "plus2"
          ? "Seguimiento creado · vence en 2 días."
          : duePreset === "plus7"
            ? "Seguimiento creado · vence en 7 días."
            : "Seguimiento creado.";
  return { error: null, ok, ...data };
}

export async function openInboxByPhoneAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  try {
    const conversation = await openConversationByPhone(
      access.tenantId,
      String(formData.get("phone") || ""),
      String(formData.get("contactName") || ""),
    );
    revalidatePath("/panel/inbox");
    const data = await pack(access.tenantId, conversation.id);
    return { error: null, ok: "Conversación lista.", ...data };
  } catch (error) {
    const data = await pack(access.tenantId, null);
    return {
      error: error instanceof Error ? error.message : "No se pudo abrir.",
      ok: null,
      ...data,
    };
  }
}
