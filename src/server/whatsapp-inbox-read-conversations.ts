import { normalizeCrmPhone } from "@/lib/crm-contacts";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { normalizeWaPhone } from "@/server/whatsapp/connection";
import {
  CONVERSATION_SELECT,
  CONVERSATION_SELECT_BASIC,
  CUSTOMER_WINDOW_MS,
  mapConversation,
  type InboxConversation,
} from "@/server/whatsapp-inbox-core";
import type { InboxPressureFilter } from "@/server/whatsapp-inbox-read-counts";

const URGENT_WINDOW_LEFT_MS = 2 * 60 * 60 * 1000;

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