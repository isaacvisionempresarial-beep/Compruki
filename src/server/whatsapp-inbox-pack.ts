"use server";

import {
  countInboxOpsPressure,
  countInboxUnreadConversations,
  getInboxConversation,
  listInboxConversations,
  listInboxConversationsByPhones,
  listInboxConversationsForPressure,
  listInboxMessages,
  markConversationRead,
  mergeInboxConversationLists,
  openConversationByPhone,
  probeInboxTables,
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
import { countOpenFollowupOps, listOpenFollowups } from "@/server/followups";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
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

export function emptyFilterBadges(): InboxFilterBadgeCounts {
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

export function emptyInboxAction(error: string): InboxActionState {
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

export async function contextForActivePhone(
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

export async function requireWhatsAppAccess() {
  const access = await assertPanelAccess();
  if (!access) return null;
  if (!hasPermission(access, "whatsapp_manage")) return null;
  return access;
}

export async function pack(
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

export function templateLanguageRank(language: string) {
  const lang = language.toLowerCase();
  if (lang === "es" || lang === "es_co") return 0;
  if (lang.startsWith("es")) return 1;
  return 2;
}

export async function loadApprovedTemplates(): Promise<InboxTemplateOption[]> {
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


