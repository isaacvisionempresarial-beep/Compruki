import { CONVERSATION_SELECT, CONVERSATION_SELECT_BASIC, mapConversation, type InboxConversation } from "@/server/whatsapp-inbox-core";

const BOT_COL_ERROR = /bot_mode|bot_handoff|bot_escalat|human_took_over|schema cache/i;
const MISSING_TABLE = /whatsapp_conversations|schema cache|does not exist/i;

type ConversationRow = Record<string, unknown>;

type RunSelect = (select: string) => PromiseLike<{ data: unknown; error: { message: string } | null }>;

export async function selectConversationRows(run: RunSelect): Promise<ConversationRow[] | null> {
  const first = await run(CONVERSATION_SELECT);
  if (!first.error) return ((first.data ?? []) as ConversationRow[]);
  if (BOT_COL_ERROR.test(first.error.message)) {
    const retry = await run(CONVERSATION_SELECT_BASIC);
    if (retry.error && MISSING_TABLE.test(retry.error.message)) return [];
    if (retry.error) throw new Error(retry.error.message);
    return (retry.data ?? []) as ConversationRow[];
  }
  if (MISSING_TABLE.test(first.error.message)) return [];
  throw new Error(first.error.message);
}

export async function selectConversationOne(run: RunSelect): Promise<InboxConversation | null> {
  const first = await run(CONVERSATION_SELECT);
  if (!first.error && first.data) return mapConversation(first.data as ConversationRow);
  if (first.error && BOT_COL_ERROR.test(first.error.message)) {
    const retry = await run(CONVERSATION_SELECT_BASIC);
    if (retry.error || !retry.data) return null;
    return mapConversation(retry.data as ConversationRow);
  }
  if (first.error || !first.data) return null;
  return mapConversation(first.data as ConversationRow);
}
