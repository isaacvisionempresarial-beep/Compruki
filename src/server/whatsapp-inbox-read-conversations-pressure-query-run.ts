import { mapConversation, type InboxConversation } from "@/server/whatsapp-inbox-core";
import type { PressureQueryRunInput } from "@/server/whatsapp-inbox-read-conversations-pressure-query-shared";
import { retryPressureQueryWithoutBotCols } from "@/server/whatsapp-inbox-read-conversations-pressure-query-retry";
export { pressureQueryHardError } from "@/server/whatsapp-inbox-read-conversations-pressure-query-shared";
export async function runPressureQueryWithBotFallback(input: PressureQueryRunInput): Promise<InboxConversation[]> {
  const { first } = input;
  if (first.error) return retryPressureQueryWithoutBotCols(input);
  return ((first.data ?? []) as unknown as Record<string, unknown>[]).map(mapConversation);
}
