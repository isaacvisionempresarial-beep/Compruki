import { CONVERSATION_SELECT, CONVERSATION_SELECT_BASIC, mapConversation, type InboxConversation } from "@/server/whatsapp-inbox-core";

const BOT_COL_ERROR = /bot_mode|bot_handoff|bot_escalat|human_took_over|schema cache/i;
const MISSING_TABLE = /whatsapp_conversations|schema cache|does not exist/i;

type ConversationRow = Record<string, unknown>;

type RunSelect = (select: string) => PromiseLike<{ data: unknown; error: { message: string } | null }>;

const failedSelect = (message: string): ConversationRow[] => { if (MISSING_TABLE.test(message)) return []; throw new Error(message); };

export async function selectConversationRows(run: RunSelect): Promise<ConversationRow[] | null> {
  const first = await run(CONVERSATION_SELECT);
  if (!first.error) return ((first.data ?? []) as ConversationRow[]);
  if (!BOT_COL_ERROR.test(first.error.message)) return failedSelect(first.error.message);
  const retry = await run(CONVERSATION_SELECT_BASIC);
  return retry.error ? failedSelect(retry.error.message) : ((retry.data ?? []) as ConversationRow[]);
}

export async function selectConversationOne(run: RunSelect): Promise<InboxConversation | null> {
  const first = await run(CONVERSATION_SELECT);
  if (!first.error && first.data) return mapConversation(first.data as ConversationRow);
  if (!first.error || !BOT_COL_ERROR.test(first.error.message)) return null;
  const retry = await run(CONVERSATION_SELECT_BASIC);
  return retry.error || !retry.data ? null : mapConversation(retry.data as ConversationRow);
}
