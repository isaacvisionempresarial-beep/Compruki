import { CONVERSATION_SELECT_BASIC, mapConversation, type InboxConversation } from "@/server/whatsapp-inbox-core";
import { applyPressurePredicates } from "@/server/whatsapp-inbox-read-conversations-pressure-filter";
import { MISSING_TABLE, type PressureQueryRunInput } from "@/server/whatsapp-inbox-read-conversations-pressure-query-shared";

export { pressureQueryHardError } from "@/server/whatsapp-inbox-read-conversations-pressure-query-shared";

export async function runPressureQueryWithBotFallback(input: PressureQueryRunInput): Promise<InboxConversation[]> {
  const { base, filter, actorUserId, windowClosedAt, urgentBefore, ascending, capped, first } = input;
  if (first.error) {
    if (filter === "bot") return [];
    const retryFiltered = applyPressurePredicates(base(CONVERSATION_SELECT_BASIC), filter, actorUserId, windowClosedAt, urgentBefore, { includeBotCols: false });
    if (!retryFiltered) return [];
    const retry = await retryFiltered.order("last_message_at", { ascending }).limit(capped);
    if (retry.error) { if (MISSING_TABLE.test(retry.error.message)) return []; throw new Error(retry.error.message); }
    return ((retry.data ?? []) as unknown as Record<string, unknown>[]).map(mapConversation);
  }
  return ((first.data ?? []) as unknown as Record<string, unknown>[]).map(mapConversation);
}
