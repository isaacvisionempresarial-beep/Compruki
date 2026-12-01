"use server";

import { revalidatePath } from "next/cache";
import { runWhatsAppBotMaintenance } from "@/server/whatsapp-bot";
import { updateWhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { readBotSettingsForm } from "@/server/whatsapp-bot-actions-settings-form";
import { requireWaManage, type BotPanelState } from "@/server/whatsapp-bot-actions-shared";

export async function runBotMaintenanceAction(_prev: BotPanelState, _formData: FormData): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return { error: "Sin permiso WhatsApp.", ok: null };
  try {
    const result = await runWhatsAppBotMaintenance(access.tenantId, { reengageLimit: 20, handoffLimit: 30 });
    for (const path of ["/panel/whatsapp", "/panel/inbox"]) revalidatePath(path);
    return { error: null, ok: `Retoma: ${result.reengage.sent} envío(s) · Handoff→CRM: ${result.handoffs.escalated} caso(s).` };
  } catch (error) { return { error: error instanceof Error ? error.message.slice(0, 160) : "No se pudo ejecutar retoma.", ok: null }; }
}

export async function updateWhatsAppBotSettingsAction(_prev: BotPanelState, formData: FormData): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return { error: "Sin permiso WhatsApp.", ok: null };
  const result = await updateWhatsAppBotSettings(readBotSettingsForm(formData));
  if (result.error) return { error: result.error, ok: null };
  for (const path of ["/panel/whatsapp", "/panel/agentes"]) revalidatePath(path);
  return { error: null, ok: "Bot actualizado." };
}