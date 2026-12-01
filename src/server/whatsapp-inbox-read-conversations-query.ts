import { createAdminSupabase } from "@/lib/supabase/admin";
import {
  CONVERSATION_SELECT,
  CONVERSATION_SELECT_BASIC,
  mapConversation,
  type InboxConversation,
} from "@/server/whatsapp-inbox-core";

const BOT_COL_ERROR = /bot_mode|bot_handoff|bot_escalat|human_took_over|schema cache/i;
const MISSING_TABLE = /whatsapp_conversations|schema cache|does not exist/i;

type ConversationRow = Record<string, unknown>;

async function selectConversationRows(
  run: (select: string) => PromiseLike<{ data: unknown; error: { message: string } | null }>,
): Promise<ConversationRow[] | null> {
  const first = await run(CONVERSATION_SELECT);
  if (!first.error) return ((first.data ?? []) as ConversationRow[]);
  if (BOT_COL_ERROR.test(first.error.message)) {
    const retry = await run(CONVERSATION_SELECT_BASIC);
    if (retry.error) {
      if (MISSING_TABLE.test(retry.error.message)) return [];
      throw new Error(retry.error.message);
    }
    return (retry.data ?? []) as ConversationRow[];
  }
  if (MISSING_TABLE.test(first.error.message)) return [];
  throw new Error(first.error.message);
}

async function selectConversationOne(
  run: (select: string) => PromiseLike<{ data: unknown; error: { message: string } | null }>,
): Promise<InboxConversation | null> {
  const first = await run(CONVERSATION_SELECT);
  if (!first.error && first.data) {
    return mapConversation(first.data as ConversationRow);
  }
  if (first.error && BOT_COL_ERROR.test(first.error.message)) {
    const retry = await run(CONVERSATION_SELECT_BASIC);
    if (retry.error || !retry.data) return null;
    return mapConversation(retry.data as ConversationRow);
  }
  if (first.error || !first.data) return null;
  return mapConversation(first.data as ConversationRow);
}

export async function queryInboxConversationList(tenantId: string, limit: number): Promise<InboxConversation[]> {
  const supabase = createAdminSupabase();
  const rows = await selectConversationRows((select) =>
    supabase
      .from("whatsapp_conversations")
      .select(select)
      .eq("tenant_id", tenantId)
      .order("last_message_at", { ascending: false })
      .limit(limit),
  );
  if (!rows) return [];
  return rows.map(mapConversation);
}

export async function queryInboxConversationsByPhones(
  tenantId: string,
  phones: string[],
): Promise<InboxConversation[]> {
  const supabase = createAdminSupabase();
  const rows = await selectConversationRows((select) =>
    supabase.from("whatsapp_conversations").select(select).eq("tenant_id", tenantId).in("phone", phones),
  );
  if (!rows) return [];
  return rows.map(mapConversation);
}

export async function queryInboxConversationOne(
  tenantId: string,
  conversationId: string,
): Promise<InboxConversation | null> {
  const supabase = createAdminSupabase();
  return selectConversationOne((select) =>
    supabase
      .from("whatsapp_conversations")
      .select(select)
      .eq("tenant_id", tenantId)
      .eq("id", conversationId)
      .maybeSingle(),
  );
}