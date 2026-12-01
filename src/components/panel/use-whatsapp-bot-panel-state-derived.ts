import type { BotPanelState } from "@/server/whatsapp-bot-actions";

export function whatsAppBotPanelFlashError(
  settingsState: BotPanelState,
  faqState: BotPanelState,
  deleteState: BotPanelState,
  toggleState: BotPanelState,
  seedState: BotPanelState,
  maintState: BotPanelState,
  seedNote: string | null,
) {
  const flash =
    settingsState.ok ||
    faqState.ok ||
    deleteState.ok ||
    toggleState.ok ||
    seedState.ok ||
    maintState.ok ||
    seedNote;
  const error =
    settingsState.error ||
    faqState.error ||
    deleteState.error ||
    toggleState.error ||
    seedState.error ||
    maintState.error;
  return { flash, error };
}