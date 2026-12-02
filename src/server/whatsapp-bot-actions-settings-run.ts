import { runWhatsAppBotMaintenance } from "@/server/whatsapp-bot";
import { updateWhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { readBotSettingsForm } from "@/server/whatsapp-bot-actions-settings-form";
import type { BotPanelState } from "@/server/whatsapp-bot-actions-shared";
import { finishQuickReply } from "@/server/whatsapp-bot-actions-quick-done";

export async function runBotMaintenanceState(tenantId: string): Promise<BotPanelState> {
  try {
    const result = await runWhatsAppBotMaintenance(tenantId, { reengageLimit: 20, handoffLimit: 30 });
    return finishQuickReply(null, `Retoma: ${result.reengage.sent} envío(s) · Handoff→CRM: ${result.handoffs.escalated} caso(s).`);
  } catch (error) { return { error: error instanceof Error ? error.message.slice(0, 160) : "No se pudo ejecutar retoma.", ok: null }; }
}

export async function saveBotSettingsState(formData: FormData): Promise<BotPanelState> {
  return finishQuickReply((await updateWhatsAppBotSettings(readBotSettingsForm(formData))).error, "Bot actualizado.", ["/panel/whatsapp", "/panel/agentes"]);
}
