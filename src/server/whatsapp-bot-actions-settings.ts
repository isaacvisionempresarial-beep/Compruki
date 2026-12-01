"use server";

import { runWhatsAppBotMaintenance } from "@/server/whatsapp-bot";
import { updateWhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { readBotSettingsForm } from "@/server/whatsapp-bot-actions-settings-form";
import { requireWaManage, type BotPanelState } from "@/server/whatsapp-bot-actions-shared";
import { finishQuickReply, quickReplyDenied } from "@/server/whatsapp-bot-actions-quick-done";

export async function runBotMaintenanceAction(_prev: BotPanelState, _formData: FormData): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return quickReplyDenied;
  try {
    const result = await runWhatsAppBotMaintenance(access.tenantId, { reengageLimit: 20, handoffLimit: 30 });
    return finishQuickReply(null, `Retoma: ${result.reengage.sent} envío(s) · Handoff→CRM: ${result.handoffs.escalated} caso(s).`);
  } catch (error) { return { error: error instanceof Error ? error.message.slice(0, 160) : "No se pudo ejecutar retoma.", ok: null }; }
}

export async function updateWhatsAppBotSettingsAction(_prev: BotPanelState, formData: FormData): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return quickReplyDenied;
  return finishQuickReply((await updateWhatsAppBotSettings(readBotSettingsForm(formData))).error, "Bot actualizado.", ["/panel/whatsapp", "/panel/agentes"]);
}
