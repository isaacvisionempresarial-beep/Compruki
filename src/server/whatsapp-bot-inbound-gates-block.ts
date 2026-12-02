import type { WhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { countBotSendsToday, type readConversationBotState } from "@/server/whatsapp-bot-state";
export type ConversationBotState = NonNullable<Awaited<ReturnType<typeof readConversationBotState>>>;
export async function botStateBlockReason(tenantId: string, state: ConversationBotState, settings: WhatsAppBotSettings): Promise<string | null> {
  if (state.botMode === "human" || state.humanTookOverAt) return "humano";
  if (state.botMode === "paused" || state.botEscalatedAt) return "escalado";
  return (await countBotSendsToday(tenantId)) >= settings.dailySendCap ? "cap-diario" : null;
}
