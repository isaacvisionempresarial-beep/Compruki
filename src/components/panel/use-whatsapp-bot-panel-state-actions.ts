"use client";

import { useActionState } from "react";
import { runBotMaintenanceAction, updateWhatsAppBotSettingsAction, type BotPanelState } from "@/server/whatsapp-bot-actions";
import { useWhatsAppBotPanelFaqActionStates } from "@/components/panel/use-whatsapp-bot-panel-state-actions-faq";

const empty: BotPanelState = { error: null, ok: null };

export function useWhatsAppBotPanelActionStates() {
  const [settingsState, settingsAction, savingSettings] = useActionState(updateWhatsAppBotSettingsAction, empty);
  const faq = useWhatsAppBotPanelFaqActionStates();
  const [maintState, maintAction, runningMaint] = useActionState(runBotMaintenanceAction, empty);
  return { settingsState, settingsAction, savingSettings, ...faq, maintState, maintAction, runningMaint };
}
