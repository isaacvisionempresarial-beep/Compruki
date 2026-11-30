import { normalizeCrmPhone } from "@/lib/crm-contacts";
import {
  normalizeFollowupStage,
  type FollowupStageId,
} from "@/lib/crm-pipeline";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { mediaIdFromDetail } from "@/lib/whatsapp-media";
import { syncOpenFollowupsFromConversation } from "@/server/followups";
import {
  insertWhatsAppMessage,
  normalizeWaPhone,
  resolveBusinessPhoneLabel,
  upsertWhatsAppConversation,
} from "@/server/whatsapp/connection";
import { requireMetaWaEnv, metaWaConfigured } from "@/server/whatsapp/env";
import {
  markWhatsAppInboundRead,
  sendWhatsAppTemplate,
  sendWhatsAppText,
  MetaApiError,
} from "@/server/whatsapp/meta-client";

export { mediaIdFromDetail } from "@/lib/whatsapp-media";

export type InboxConversation = {
  id: string;
  phone: string;
  contactName: string;
  status: "open" | "pending" | "closed";
  pipelineStage: FollowupStageId;
  lastMessageAt: string;
  lastMessagePreview: string;
  lastDirection: "inbound" | "outbound";
  unreadCount: number;
  assignedTo: string;
  /** null = bot no pide atención; handoff = espera; escalated = CRM creado / bot pausado. */
  botQueue: null | "handoff" | "escalated";
};

export type InboxMessage = {
  id: string;
  waMessageId: string;
  direction: "inbound" | "outbound";
  body: string;
  messageType: string;
  deliveryStatus: string;
  deliveryDetail: string;
  mediaId: string;
  createdBy: string;
  createdAt: string;
};

const CUSTOMER_WINDOW_MS = 24 * 60 * 60 * 1000;

function mapInboxMessage(row: Record<string, unknown>): InboxMessage {
  const deliveryDetail = String(row.delivery_detail ?? "");
  return {
    id: String(row.id),
    waMessageId: String(row.wa_message_id),
    direction: row.direction === "outbound" ? "outbound" : "inbound",
    body: String(row.body ?? ""),
    messageType: String(row.message_type ?? "text"),
    deliveryStatus: String(row.delivery_status ?? ""),
    deliveryDetail,
    mediaId: mediaIdFromDetail(deliveryDetail),
    createdBy: String(row.created_by ?? ""),
    createdAt: String(row.created_at),
  };
}

/** Texto libre solo tras un entrante del contacto en las últimas 24 h. */
export async function assertCustomerServiceWindow(tenantId: string, conversationId: string) {
  const messages = await listInboxMessages(tenantId, conversationId, 80);
  const lastInbound = [...messages].reverse().find((msg) => msg.direction === "inbound");
  if (!lastInbound) {
    const phoneLabel = await resolveBusinessPhoneLabel(tenantId);
    const helloHint = phoneLabel
      ? `o pídele un «hola» al ${phoneLabel}`
      : "o pídele un «hola» a tu WhatsApp Business";
    throw new Error(
      `Este contacto aún no te escribió al WhatsApp de la tienda. Meta bloquea el texto libre: usa una plantilla aprobada (abajo) ${helloHint}.`,
    );
  }
  const age = Date.now() - new Date(lastInbound.createdAt).getTime();
  if (Number.isFinite(age) && age > CUSTOMER_WINDOW_MS) {
    throw new Error(
      "Pasaron más de 24 h desde su último mensaje. Usa una plantilla Meta para volver a contactarla.",
    );
  }
}

const CONVERSATION_SELECT =
  "id, phone, contact_name, status, pipeline_stage, last_message_at, last_message_preview, last_direction, unread_count, assigned_to, bot_mode, bot_handoff_started_at, bot_escalated_at, human_took_over_at";
const CONVERSATION_SELECT_BASIC =
  "id, phone, contact_name, status, pipeline_stage, last_message_at, last_message_preview, last_direction, unread_count, assigned_to";

function mapConversation(row: Record<string, unknown>): InboxConversation {
  const botMode = String(row.bot_mode ?? "auto");
  const human = Boolean(row.human_took_over_at) || botMode === "human";
  let botQueue: InboxConversation["botQueue"] = null;
  if (!human && row.status !== "closed") {
    if (row.bot_escalated_at || botMode === "paused") botQueue = "escalated";
    else if (row.bot_handoff_started_at) botQueue = "handoff";
  }
  return {
    id: String(row.id),
    phone: String(row.phone ?? ""),
    contactName: String(row.contact_name ?? ""),
    status: row.status === "closed" || row.status === "pending" ? row.status : "open",
    pipelineStage: normalizeFollowupStage(typeof row.pipeline_stage === "string" ? row.pipeline_stage : "nuevo"),
    lastMessageAt: String(row.last_message_at ?? ""),
    lastMessagePreview: String(row.last_message_preview ?? ""),
    lastDirection: row.last_direction === "outbound" ? "outbound" : "inbound",
    unreadCount: Number(row.unread_count ?? 0),
    assignedTo: String(row.assigned_to ?? ""),
    botQueue,
  };
}

export async function probeInboxTables(): Promise<boolean> {
  try {
    const supabase = createAdminSupabase();
    const { error } = await supabase.from("whatsapp_conversations").select("id").limit(1);
    return !error;
  } catch {
    return false;
  }
}

export async function countInboxUnread(tenantId: string): Promise<number> {
  try {
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("whatsapp_conversations")
      .select("unread_count")
      .eq("tenant_id", tenantId)
      .gt("unread_count", 0)
      .limit(500);
    if (error || !data) return 0;
    return data.reduce((sum, row) => sum + Number(row.unread_count || 0), 0);
  } catch {
    return 0;
  }
}

/** Badge del menú: lo mayor entre no leídos y chats por responder. */
export async function countInboxNavAttention(tenantId: string): Promise<number> {
  try {
    const supabase = createAdminSupabase();
    const [unreadRows, awaitingRows] = await Promise.all([
      supabase
        .from("whatsapp_conversations")
        .select("unread_count")
        .eq("tenant_id", tenantId)
        .gt("unread_count", 0)
        .limit(500),
      supabase
        .from("whatsapp_conversations")
        .select("id", { count: "exact", head: true })
        .eq("tenant_id", tenantId)
        .eq("last_direction", "inbound")
        .neq("status", "closed"),
    ]);
    if (unreadRows.error && awaitingRows.error) return 0;
    const unread = (unreadRows.data ?? []).reduce(
      (sum, row) => sum + Number(row.unread_count || 0),
      0,
    );
    const awaiting = awaitingRows.count ?? 0;
    return Math.max(unread, awaiting);
  } catch {
    return 0;
  }
}

const URGENT_WINDOW_LEFT_MS = 2 * 60 * 60 * 1000;

export type InboxOpsPressure = {
  unread: number;
  openChats: number;
  freeChats: number;
  myChats: number;
  awaitingReply: number;
  urgentWindow: number;
  needsTemplate: number;
  /** Handoff bot en curso o escalado a CRM (sin humano). */
  botQueue: number;
};

/** Conteos WA del home: exactos en DB (no cortados al top-80 ni a un sample). */
export async function countInboxOpsPressure(
  tenantId: string,
  actorUserId: string,
  now = Date.now(),
): Promise<InboxOpsPressure> {
  const empty: InboxOpsPressure = {
    unread: 0,
    openChats: 0,
    freeChats: 0,
    myChats: 0,
    awaitingReply: 0,
    urgentWindow: 0,
    needsTemplate: 0,
    botQueue: 0,
  };
  try {
    const supabase = createAdminSupabase();
    const openCount = () =>
      supabase
        .from("whatsapp_conversations")
        .select("id", { count: "exact", head: true })
        .eq("tenant_id", tenantId)
        .neq("status", "closed");
    const awaitingCount = () => openCount().eq("last_direction", "inbound");
    // Ventana Meta: left = last_message_at + 24h − now.
    // Urgente: 0 < left < 2h → (now−24h) < last_message_at < (now−22h).
    // Plantilla: left ≤ 0 → last_message_at ≤ now−24h (o vacío).
    const windowClosedAt = new Date(now - CUSTOMER_WINDOW_MS).toISOString();
    const urgentBefore = new Date(now - (CUSTOMER_WINDOW_MS - URGENT_WINDOW_LEFT_MS)).toISOString();

    const [
      unread,
      openChats,
      freeChats,
      myChats,
      awaitingExact,
      urgentExact,
      templateExact,
      botExact,
    ] = await Promise.all([
      countInboxUnread(tenantId),
      openCount(),
      openCount().or("assigned_to.is.null,assigned_to.eq."),
      actorUserId
        ? openCount().eq("assigned_to", actorUserId)
        : Promise.resolve({ count: 0, error: null as null }),
      awaitingCount(),
      awaitingCount().gt("last_message_at", windowClosedAt).lt("last_message_at", urgentBefore),
      awaitingCount().or(`last_message_at.is.null,last_message_at.lte."${windowClosedAt}"`),
      openCount()
        .neq("bot_mode", "human")
        .or("bot_mode.eq.paused,bot_handoff_started_at.not.is.null"),
    ]);

    if (
      openChats.error &&
      freeChats.error &&
      myChats.error &&
      awaitingExact.error &&
      urgentExact.error &&
      templateExact.error
    ) {
      return { ...empty, unread };
    }

    return {
      unread,
      openChats: openChats.count ?? 0,
      freeChats: freeChats.count ?? 0,
      myChats: typeof myChats.count === "number" ? myChats.count : 0,
      awaitingReply: awaitingExact.count ?? 0,
      urgentWindow: urgentExact.count ?? 0,
      needsTemplate: templateExact.count ?? 0,
      botQueue: botExact.error ? 0 : (botExact.count ?? 0),
    };
  } catch {
    return empty;
  }
}

/** Chats con al menos 1 no leído (badge de filtro, no suma de mensajes). */
export async function countInboxUnreadConversations(tenantId: string): Promise<number> {
  try {
    const supabase = createAdminSupabase();
    const { count, error } = await supabase
      .from("whatsapp_conversations")
      .select("id", { count: "exact", head: true })
      .eq("tenant_id", tenantId)
      .gt("unread_count", 0);
    if (error || typeof count !== "number") return 0;
    return count;
  } catch {
    return 0;
  }
}

export type InboxPressureFilter =
  | "mine"
  | "unassigned"
  | "unread"
  | "awaiting"
  | "urgent"
  | "template"
  | "bot";

/** Hidrata la lista Inbox para un filtro de presión WA (mismos predicados que los counts). */
export async function listInboxConversationsForPressure(
  tenantId: string,
  filter: InboxPressureFilter,
  actorUserId: string,
  limit = 80,
  now = Date.now(),
): Promise<InboxConversation[]> {
  const capped = Math.min(120, Math.max(1, limit));
  const supabase = createAdminSupabase();
  const base = (cols = CONVERSATION_SELECT) =>
    supabase.from("whatsapp_conversations").select(cols).eq("tenant_id", tenantId);

  const windowClosedAt = new Date(now - CUSTOMER_WINDOW_MS).toISOString();
  const urgentBefore = new Date(now - (CUSTOMER_WINDOW_MS - URGENT_WINDOW_LEFT_MS)).toISOString();

  let query = base();
  if (filter === "mine") {
    if (!actorUserId) return [];
    query = query.eq("assigned_to", actorUserId).neq("status", "closed");
  } else if (filter === "unassigned") {
    query = query.neq("status", "closed").or("assigned_to.is.null,assigned_to.eq.");
  } else if (filter === "unread") {
    query = query.gt("unread_count", 0);
  } else if (filter === "awaiting") {
    query = query.eq("last_direction", "inbound").neq("status", "closed");
  } else if (filter === "urgent") {
    query = query
      .eq("last_direction", "inbound")
      .neq("status", "closed")
      .gt("last_message_at", windowClosedAt)
      .lt("last_message_at", urgentBefore);
  } else if (filter === "template") {
    query = query
      .eq("last_direction", "inbound")
      .neq("status", "closed")
      .or(`last_message_at.is.null,last_message_at.lte."${windowClosedAt}"`);
  } else if (filter === "bot") {
    query = query
      .neq("status", "closed")
      .neq("bot_mode", "human")
      .or("bot_mode.eq.paused,bot_handoff_started_at.not.is.null");
  }

  // Awaiting/urgent/template/bot: más viejo primero (menos ventana / más espera).
  const ascending =
    filter === "awaiting" || filter === "urgent" || filter === "template" || filter === "bot";
  const first = await query.order("last_message_at", { ascending }).limit(capped);
  if (
    first.error &&
    /bot_mode|bot_handoff|bot_escalat|human_took_over|schema cache/i.test(first.error.message)
  ) {
    if (filter === "bot") return [];
    let fallback = base(CONVERSATION_SELECT_BASIC);
    if (filter === "mine") {
      if (!actorUserId) return [];
      fallback = fallback.eq("assigned_to", actorUserId).neq("status", "closed");
    } else if (filter === "unassigned") {
      fallback = fallback.neq("status", "closed").or("assigned_to.is.null,assigned_to.eq.");
    } else if (filter === "unread") {
      fallback = fallback.gt("unread_count", 0);
    } else if (filter === "awaiting") {
      fallback = fallback.eq("last_direction", "inbound").neq("status", "closed");
    } else if (filter === "urgent") {
      fallback = fallback
        .eq("last_direction", "inbound")
        .neq("status", "closed")
        .gt("last_message_at", windowClosedAt)
        .lt("last_message_at", urgentBefore);
    } else if (filter === "template") {
      fallback = fallback
        .eq("last_direction", "inbound")
        .neq("status", "closed")
        .or(`last_message_at.is.null,last_message_at.lte."${windowClosedAt}"`);
    }
    const retry = await fallback.order("last_message_at", { ascending }).limit(capped);
    if (retry.error) {
      if (/whatsapp_conversations|schema cache|does not exist/i.test(retry.error.message)) return [];
      throw new Error(retry.error.message);
    }
    return ((retry.data ?? []) as unknown as Record<string, unknown>[]).map(mapConversation);
  }
  if (first.error) {
    if (
      /whatsapp_conversations|schema cache|does not exist|bot_mode|bot_handoff/i.test(
        first.error.message,
      )
    ) {
      return [];
    }
    throw new Error(first.error.message);
  }
  return ((first.data ?? []) as unknown as Record<string, unknown>[]).map(mapConversation);
}

export async function listInboxConversations(tenantId: string, limit = 80): Promise<InboxConversation[]> {
  const supabase = createAdminSupabase();
  const first = await supabase
    .from("whatsapp_conversations")
    .select(CONVERSATION_SELECT)
    .eq("tenant_id", tenantId)
    .order("last_message_at", { ascending: false })
    .limit(limit);
  if (
    first.error &&
    /bot_mode|bot_handoff|bot_escalat|human_took_over|schema cache/i.test(first.error.message)
  ) {
    const retry = await supabase
      .from("whatsapp_conversations")
      .select(CONVERSATION_SELECT_BASIC)
      .eq("tenant_id", tenantId)
      .order("last_message_at", { ascending: false })
      .limit(limit);
    if (retry.error) {
      if (/whatsapp_conversations|schema cache|does not exist/i.test(retry.error.message)) return [];
      throw new Error(retry.error.message);
    }
    return ((retry.data ?? []) as unknown as Record<string, unknown>[]).map(mapConversation);
  }
  if (first.error) {
    if (/whatsapp_conversations|schema cache|does not exist/i.test(first.error.message)) return [];
    throw new Error(first.error.message);
  }
  return ((first.data ?? []) as unknown as Record<string, unknown>[]).map(mapConversation);
}

/** Chats por celular (10 dígitos o 57…); sirve para anclar CRM frío fuera del top reciente. */
export async function listInboxConversationsByPhones(
  tenantId: string,
  phones: string[],
): Promise<InboxConversation[]> {
  const variants = new Set<string>();
  for (const raw of phones) {
    const local = normalizeCrmPhone(raw);
    if (local.length === 10) {
      variants.add(local);
      variants.add(`57${local}`);
    }
    const wa = normalizeWaPhone(raw);
    if (wa) variants.add(wa);
  }
  const list = [...variants];
  if (list.length === 0) return [];
  const supabase = createAdminSupabase();
  const first = await supabase
    .from("whatsapp_conversations")
    .select(CONVERSATION_SELECT)
    .eq("tenant_id", tenantId)
    .in("phone", list);
  if (
    first.error &&
    /bot_mode|bot_handoff|bot_escalat|human_took_over|schema cache/i.test(first.error.message)
  ) {
    const retry = await supabase
      .from("whatsapp_conversations")
      .select(CONVERSATION_SELECT_BASIC)
      .eq("tenant_id", tenantId)
      .in("phone", list);
    if (retry.error) {
      if (/whatsapp_conversations|schema cache|does not exist/i.test(retry.error.message)) return [];
      throw new Error(retry.error.message);
    }
    return ((retry.data ?? []) as unknown as Record<string, unknown>[]).map(mapConversation);
  }
  if (first.error) {
    if (/whatsapp_conversations|schema cache|does not exist/i.test(first.error.message)) return [];
    throw new Error(first.error.message);
  }
  return ((first.data ?? []) as unknown as Record<string, unknown>[]).map(mapConversation);
}

/** Une listas sin duplicar id ni el mismo celular normalizado (gana el de más actividad). */
export function mergeInboxConversationLists(
  primary: InboxConversation[],
  extra: InboxConversation[],
): InboxConversation[] {
  const bestByPhone = new Map<string, InboxConversation>();
  const noPhone: InboxConversation[] = [];
  for (const item of [...primary, ...extra]) {
    const key = normalizeCrmPhone(item.phone);
    if (key.length !== 10) {
      if (!noPhone.some((row) => row.id === item.id)) noPhone.push(item);
      continue;
    }
    const prev = bestByPhone.get(key);
    if (!prev || (item.lastMessageAt || "") > (prev.lastMessageAt || "")) {
      bestByPhone.set(key, item);
    }
  }
  const seen = new Set<string>();
  const out: InboxConversation[] = [];
  for (const item of primary) {
    const key = normalizeCrmPhone(item.phone);
    const chosen = key.length === 10 ? bestByPhone.get(key) : item;
    if (!chosen || seen.has(chosen.id)) continue;
    seen.add(chosen.id);
    out.push(chosen);
  }
  for (const item of extra) {
    const key = normalizeCrmPhone(item.phone);
    const chosen = key.length === 10 ? bestByPhone.get(key) : item;
    if (!chosen || seen.has(chosen.id)) continue;
    seen.add(chosen.id);
    out.push(chosen);
  }
  for (const item of noPhone) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    out.push(item);
  }
  return out;
}

export async function getInboxConversation(tenantId: string, conversationId: string): Promise<InboxConversation | null> {
  const supabase = createAdminSupabase();
  const first = await supabase
    .from("whatsapp_conversations")
    .select(CONVERSATION_SELECT)
    .eq("tenant_id", tenantId)
    .eq("id", conversationId)
    .maybeSingle();
  if (
    first.error &&
    /bot_mode|bot_handoff|bot_escalat|human_took_over|schema cache/i.test(first.error.message)
  ) {
    const retry = await supabase
      .from("whatsapp_conversations")
      .select(CONVERSATION_SELECT_BASIC)
      .eq("tenant_id", tenantId)
      .eq("id", conversationId)
      .maybeSingle();
    if (retry.error || !retry.data) return null;
    return mapConversation(retry.data as unknown as Record<string, unknown>);
  }
  if (first.error || !first.data) return null;
  return mapConversation(first.data as unknown as Record<string, unknown>);
}

export async function listInboxMessages(tenantId: string, conversationId: string, limit = 120): Promise<InboxMessage[]> {
  const supabase = createAdminSupabase();
  const fields =
    "id, wa_message_id, direction, body, message_type, delivery_status, delivery_detail, created_by, created_at";
  const { data, error } = await supabase
    .from("whatsapp_messages")
    .select(fields)
    .eq("tenant_id", tenantId)
    .eq("conversation_id", conversationId)
    .neq("message_type", "status")
    .order("created_at", { ascending: true })
    .limit(limit);
  if (error) {
    // Fallback por teléfono si aún no hay conversation_id poblado
    const conversation = await getInboxConversation(tenantId, conversationId);
    if (!conversation) return [];
    const byPhone = await supabase
      .from("whatsapp_messages")
      .select(fields)
      .eq("tenant_id", tenantId)
      .eq("phone", conversation.phone)
      .neq("message_type", "status")
      .order("created_at", { ascending: true })
      .limit(limit);
    if (byPhone.error || !byPhone.data) return [];
    return byPhone.data.map((row) => mapInboxMessage(row as Record<string, unknown>));
  }
  return (data ?? []).map((row) => mapInboxMessage(row as Record<string, unknown>));
}

export async function getInboxMessageById(
  tenantId: string,
  messageId: string,
): Promise<InboxMessage | null> {
  const supabase = createAdminSupabase();
  const { data, error } = await supabase
    .from("whatsapp_messages")
    .select(
      "id, wa_message_id, direction, body, message_type, delivery_status, delivery_detail, created_by, created_at",
    )
    .eq("tenant_id", tenantId)
    .eq("id", messageId)
    .maybeSingle();
  if (error || !data) return null;
  return mapInboxMessage(data as Record<string, unknown>);
}

export async function markConversationRead(tenantId: string, conversationId: string) {
  const supabase = createAdminSupabase();
  await supabase
    .from("whatsapp_conversations")
    .update({ unread_count: 0, updated_at: new Date().toISOString() })
    .eq("tenant_id", tenantId)
    .eq("id", conversationId);

  await signalWhatsAppReadReceipt(tenantId, conversationId, { typing: false });
}

/** Leído (+ opcional «escribiendo…») hacia Meta con el último wamid entrante. */
export async function signalWhatsAppReadReceipt(
  tenantId: string,
  conversationId: string,
  opts?: { typing?: boolean },
) {
  if (!metaWaConfigured()) return;
  try {
    const messages = await listInboxMessages(tenantId, conversationId, 40);
    const lastInbound = [...messages].reverse().find((msg) => msg.direction === "inbound");
    const waId = lastInbound?.waMessageId?.trim() || "";
    if (!waId || waId.startsWith("local:") || !waId.startsWith("wamid")) return;
    await markWhatsAppInboundRead(requireMetaWaEnv(), waId, { typing: Boolean(opts?.typing) });
  } catch {
    // No bloquea el Inbox si Meta falla.
  }
}

export async function markAllInboxRead(tenantId: string): Promise<number> {
  const supabase = createAdminSupabase();
  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .update({ unread_count: 0, updated_at: new Date().toISOString() })
    .eq("tenant_id", tenantId)
    .gt("unread_count", 0)
    .select("id");
  if (error) throw new Error(error.message);
  return data?.length ?? 0;
}

export async function updateConversationPipeline(
  tenantId: string,
  conversationId: string,
  stage: FollowupStageId,
  status?: "open" | "pending" | "closed",
): Promise<{ syncWarning: string | null }> {
  const existing = await getInboxConversation(tenantId, conversationId);
  if (!existing) throw new Error("Conversación no encontrada.");
  const previousStage = existing.pipelineStage;
  const stageChanged = previousStage !== stage;
  const supabase = createAdminSupabase();
  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .update({
      pipeline_stage: stage,
      ...(status ? { status } : {}),
      updated_at: new Date().toISOString(),
    })
    .eq("tenant_id", tenantId)
    .eq("id", conversationId)
    .select("phone")
    .maybeSingle();
  if (error) throw new Error(error.message);
  // Status-only: no reescribe etapas CRM. Si cambió etapa: solo las que espejaban la anterior.
  let syncWarning: string | null = null;
  if (stageChanged && data?.phone) {
    const sync = await syncOpenFollowupsFromConversation({
      tenantId,
      phone: String(data.phone),
      stage,
      previousStage,
      stageScope: "soft",
    });
    if (sync.error) {
      syncWarning = "Chat actualizado; no se pudo espejar la etapa al CRM.";
    }
  }
  return { syncWarning };
}

export async function updateConversationContactName(
  tenantId: string,
  conversationId: string,
  contactName: string,
) {
  const supabase = createAdminSupabase();
  const name = contactName.trim().slice(0, 80);
  const { error } = await supabase
    .from("whatsapp_conversations")
    .update({
      contact_name: name,
      updated_at: new Date().toISOString(),
    })
    .eq("tenant_id", tenantId)
    .eq("id", conversationId);
  if (error) throw new Error(error.message);
}

export async function assignConversation(
  tenantId: string,
  conversationId: string,
  assignedTo: string,
): Promise<{ syncWarning: string | null }> {
  const supabase = createAdminSupabase();
  const value = assignedTo.trim();
  const existing = await getInboxConversation(tenantId, conversationId);
  if (!existing) throw new Error("Conversación no encontrada.");
  const previousAssignedTo = existing.assignedTo;
  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .update({
      assigned_to: value,
      updated_at: new Date().toISOString(),
    })
    .eq("tenant_id", tenantId)
    .eq("id", conversationId)
    .select("phone")
    .maybeSingle();
  if (error) throw new Error(error.message);
  let syncWarning: string | null = null;
  if (data?.phone) {
    const sync = await syncOpenFollowupsFromConversation({
      tenantId,
      phone: String(data.phone),
      assignedTo: value,
      previousAssignedTo,
      assignScope: "soft",
    });
    if (sync.error) {
      syncWarning = "Chat actualizado; no se pudo espejar el responsable al CRM.";
    }
  }
  return { syncWarning };
}

export async function sendInboxText(input: {
  tenantId: string;
  conversationId: string;
  body: string;
  actorName: string;
}) {
  if (!metaWaConfigured()) throw new Error("Faltan META_WA_* en Railway.");
  const body = input.body.trim();
  if (!body || body.length > 4096) throw new Error("Escribe un mensaje de 1 a 4096 caracteres.");

  const conversation = await getInboxConversation(input.tenantId, input.conversationId);
  if (!conversation) throw new Error("Conversación no encontrada.");
  const phone = normalizeWaPhone(conversation.phone);
  if (!phone) throw new Error("Teléfono de la conversación inválido.");
  await assertCustomerServiceWindow(input.tenantId, input.conversationId);

  const env = requireMetaWaEnv();
  let messageId: string;
  try {
    messageId = await sendWhatsAppText(env, phone, body);
  } catch (error) {
    if (error instanceof MetaApiError) throw error;
    throw new Error(error instanceof Error ? error.message : "No se pudo enviar.");
  }

  if (input.actorName.trim() && input.actorName.trim() !== "Bot Compruki") {
    const { markHumanTookOverWhatsApp } = await import("@/server/whatsapp-bot");
    await markHumanTookOverWhatsApp(input.tenantId, input.conversationId).catch(() => undefined);
  }

  await insertWhatsAppMessage(input.tenantId, {
    waMessageId: messageId,
    direction: "outbound",
    phone,
    contactName: conversation.contactName,
    body,
    messageType: "text",
    deliveryStatus: "sent",
    createdBy: input.actorName,
  });
  await markConversationRead(input.tenantId, input.conversationId);
  return messageId;
}

export async function sendInboxTemplate(input: {
  tenantId: string;
  conversationId: string;
  templateName: string;
  language: string;
  values: string[];
  actorName: string;
}) {
  if (!metaWaConfigured()) throw new Error("Faltan META_WA_* en Railway.");
  const conversation = await getInboxConversation(input.tenantId, input.conversationId);
  if (!conversation) throw new Error("Conversación no encontrada.");
  const phone = normalizeWaPhone(conversation.phone);
  if (!phone) throw new Error("Teléfono de la conversación inválido.");
  if (!input.templateName.trim()) throw new Error("Indica el nombre de la plantilla.");

  const env = requireMetaWaEnv();
  const messageId = await sendWhatsAppTemplate(env, {
    toPhoneDigits: phone,
    templateName: input.templateName.trim(),
    language: input.language.trim() || "es",
    bodyValues: input.values,
  });
  const stored = `Plantilla ${input.templateName.trim()} (${input.language})${
    input.values.length ? `: ${input.values.join(", ")}` : ""
  }`;
  await insertWhatsAppMessage(input.tenantId, {
    waMessageId: messageId,
    direction: "outbound",
    phone,
    contactName: conversation.contactName,
    body: stored,
    messageType: "template",
    deliveryStatus: "sent",
    createdBy: input.actorName,
  });
  return messageId;
}

export async function openConversationByPhone(
  tenantId: string,
  phoneRaw: string,
  contactName = "",
): Promise<InboxConversation> {
  const phone = normalizeWaPhone(phoneRaw);
  if (!phone) throw new Error("Celular inválido.");
  const id = await upsertWhatsAppConversation(tenantId, {
    phone,
    contactName,
    preview: "",
    direction: "outbound",
    bumpUnread: false,
  });
  if (!id) throw new Error("Falta la migración 021_whatsapp_inbox_crm.sql.");
  const conversation = await getInboxConversation(tenantId, id);
  if (!conversation) throw new Error("No se pudo abrir la conversación.");
  return conversation;
}
