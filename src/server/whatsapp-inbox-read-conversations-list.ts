import { normalizeCrmPhone } from "@/lib/crm-contacts";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { normalizeWaPhone } from "@/server/whatsapp/connection";
import {
  CONVERSATION_SELECT,
  CONVERSATION_SELECT_BASIC,
  mapConversation,
  type InboxConversation,
} from "@/server/whatsapp-inbox-core";

const BOT_COL_ERROR = /bot_mode|bot_handoff|bot_escalat|human_took_over|schema cache/i;
const MISSING_TABLE = /whatsapp_conversations|schema cache|does not exist/i;

export async function listInboxConversations(tenantId: string, limit = 80): Promise<InboxConversation[]> {
  const supabase = createAdminSupabase();
  const first = await supabase
    .from("whatsapp_conversations")
    .select(CONVERSATION_SELECT)
    .eq("tenant_id", tenantId)
    .order("last_message_at", { ascending: false })
    .limit(limit);
  if (first.error && BOT_COL_ERROR.test(first.error.message)) {
    const retry = await supabase
      .from("whatsapp_conversations")
      .select(CONVERSATION_SELECT_BASIC)
      .eq("tenant_id", tenantId)
      .order("last_message_at", { ascending: false })
      .limit(limit);
    if (retry.error) {
      if (MISSING_TABLE.test(retry.error.message)) return [];
      throw new Error(retry.error.message);
    }
    return ((retry.data ?? []) as unknown as Record<string, unknown>[]).map(mapConversation);
  }
  if (first.error) {
    if (MISSING_TABLE.test(first.error.message)) return [];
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
  if (first.error && BOT_COL_ERROR.test(first.error.message)) {
    const retry = await supabase
      .from("whatsapp_conversations")
      .select(CONVERSATION_SELECT_BASIC)
      .eq("tenant_id", tenantId)
      .in("phone", list);
    if (retry.error) {
      if (MISSING_TABLE.test(retry.error.message)) return [];
      throw new Error(retry.error.message);
    }
    return ((retry.data ?? []) as unknown as Record<string, unknown>[]).map(mapConversation);
  }
  if (first.error) {
    if (MISSING_TABLE.test(first.error.message)) return [];
    throw new Error(first.error.message);
  }
  return ((first.data ?? []) as unknown as Record<string, unknown>[]).map(mapConversation);
}

export async function getInboxConversation(tenantId: string, conversationId: string): Promise<InboxConversation | null> {
  const supabase = createAdminSupabase();
  const first = await supabase
    .from("whatsapp_conversations")
    .select(CONVERSATION_SELECT)
    .eq("tenant_id", tenantId)
    .eq("id", conversationId)
    .maybeSingle();
  if (first.error && BOT_COL_ERROR.test(first.error.message)) {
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