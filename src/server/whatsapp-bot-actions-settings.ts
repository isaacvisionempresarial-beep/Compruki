"use server";

import { requireWaManage, type BotPanelState } from "@/server/whatsapp-bot-actions-shared";
import { quickReplyDenied } from "@/server/whatsapp-bot-actions-quick-done";
import { runBotMaintenanceState, saveBotSettingsState } from "@/server/whatsapp-bot-actions-settings-run";

export async function runBotMaintenanceAction(_prev: BotPanelState, _formData: FormData): Promise<BotPanelState> {
  const access = await requireWaManage();
  return access ? runBotMaintenanceState(access.tenantId) : quickReplyDenied;
}

export async function updateWhatsAppBotSettingsAction(_prev: BotPanelState, formData: FormData): Promise<BotPanelState> {
  return (await requireWaManage()) ? saveBotSettingsState(formData) : quickReplyDenied;
}
