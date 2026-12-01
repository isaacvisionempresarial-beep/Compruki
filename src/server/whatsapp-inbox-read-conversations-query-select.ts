import {
  CONVERSATION_SELECT,
  CONVERSATION_SELECT_BASIC,
  mapConversation,
  type InboxConversation,
} from "@/server/whatsapp-inbox-core";

const BOT_COL_ERROR = /bot_mode|bot_handoff|bot_escalat|human_took_over|schema cache/i;
const MISSING_TABLE = /whatsapp_conversations|schema cache|does not exist/i;

type ConversationRow = Record<string, unknown>;

export async function selectConversationRows(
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

export async function selectConversationOne(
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
