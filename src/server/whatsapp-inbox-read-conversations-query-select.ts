import { CONVERSATION_SELECT, CONVERSATION_SELECT_BASIC, mapConversation, type InboxConversation } from "@/server/whatsapp-inbox-core";

const BOT_COL_ERROR = /bot_mode|bot_handoff|bot_escalat|human_took_over|schema cache/i;
const MISSING_TABLE = /whatsapp_conversations|schema cache|does not exist/i;

type ConversationRow = Record<string, unknown>; type RunSelect = (select: string) => PromiseLike<{ data: unknown; error: { message: string } | null }>;

const failedSelect = (message: string): ConversationRow[] => { if (MISSING_TABLE.test(message)) return []; throw new Error(message); };
const selectWithFallback = async (run: RunSelect) => { const first = await run(CONVERSATION_SELECT); return first.error && BOT_COL_ERROR.test(first.error.message) ? run(CONVERSATION_SELECT_BASIC) : first; }; // reintenta sin columnas del bot

export async function selectConversationRows(run: RunSelect): Promise<ConversationRow[] | null> {
  const result = await selectWithFallback(run);
  return result.error ? failedSelect(result.error.message) : ((result.data ?? []) as ConversationRow[]);
}

export async function selectConversationOne(run: RunSelect): Promise<InboxConversation | null> {
  const result = await selectWithFallback(run);
  return result.error || !result.data ? null : mapConversation(result.data as ConversationRow);
}
