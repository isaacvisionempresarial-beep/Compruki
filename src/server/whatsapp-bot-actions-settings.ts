"use server";

import { revalidatePath } from "next/cache";
import { runWhatsAppBotMaintenance } from "@/server/whatsapp-bot";
import { updateWhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import type { BotPanelState } from "@/server/whatsapp-bot-actions-shared";
import { requireWaManage } from "@/server/whatsapp-bot-actions-shared";

export async function runBotMaintenanceAction(
  _prev: BotPanelState,
  _formData: FormData,
): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return { error: "Sin permiso WhatsApp.", ok: null };
  try {
    const result = await runWhatsAppBotMaintenance(access.tenantId, {
      reengageLimit: 20,
      handoffLimit: 30,
    });
    revalidatePath("/panel/whatsapp");
    revalidatePath("/panel/inbox");
    return {
      error: null,
      ok: `Retoma: ${result.reengage.sent} envío(s) · Handoff→CRM: ${result.handoffs.escalated} caso(s).`,
    };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message.slice(0, 160) : "No se pudo ejecutar retoma.",
      ok: null,
    };
  }
}

export async function updateWhatsAppBotSettingsAction(
  _prev: BotPanelState,
  formData: FormData,
): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return { error: "Sin permiso WhatsApp.", ok: null };
  const result = await updateWhatsAppBotSettings({
    enabled: formData.getAll("enabled").map(String).includes("1"),
    handoffRetryMinutes: Number(formData.get("handoffRetryMinutes") || 15),
    handoffEscalateMinutes: Number(formData.get("handoffEscalateMinutes") || 45),
    dailySendCap: Number(formData.get("dailySendCap") || 200),
    reengageEnabled: formData.getAll("reengageEnabled").map(String).includes("1"),
    reengageHoursBeforeClose: Number(formData.get("reengageHoursBeforeClose") || 2),
  });
  if (result.error) return { error: result.error, ok: null };
  revalidatePath("/panel/whatsapp");
  revalidatePath("/panel/agentes");
  return { error: null, ok: "Bot actualizado." };
}