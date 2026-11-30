"use server";

import { revalidatePath } from "next/cache";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import {
  deleteTenantFaqEntry,
  ensureDropiFaqSeeds,
  listTenantFaq,
  probeTenantFaqTable,
  upsertTenantFaqEntry,
} from "@/server/tenant-faq";
import {
  readWhatsAppBotSettings,
  updateWhatsAppBotSettings,
} from "@/server/whatsapp-bot-settings";

export type BotPanelState = {
  error: string | null;
  ok: string | null;
};

const empty: BotPanelState = { error: null, ok: null };

async function requireWaManage() {
  const access = await assertPanelAccess();
  if (!access || !hasPermission(access, "whatsapp_manage")) return null;
  return access;
}

export async function loadWhatsAppBotPanelData() {
  const access = await requireWaManage();
  if (!access) {
    return {
      canManage: false,
      faqReady: false,
      settings: null as Awaited<ReturnType<typeof readWhatsAppBotSettings>> | null,
      faq: [] as Awaited<ReturnType<typeof listTenantFaq>>,
    };
  }
  const faqReady = await probeTenantFaqTable();
  if (faqReady) {
    await ensureDropiFaqSeeds(access.tenantId).catch(() => 0);
  }
  const [settings, faq] = await Promise.all([
    readWhatsAppBotSettings(access.tenantId),
    listTenantFaq(access.tenantId),
  ]);
  return { canManage: true, faqReady, settings, faq };
}

export async function toggleTenantFaqAction(
  _prev: BotPanelState,
  formData: FormData,
): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return { error: "Sin permiso WhatsApp.", ok: null };
  const id = String(formData.get("id") || "").trim();
  if (!id) return { error: "Falta el id.", ok: null };
  const enabled = String(formData.get("enabled") || "") === "1";
  const current = (await listTenantFaq(access.tenantId)).find((row) => row.id === id);
  if (!current) return { error: "FAQ no encontrada.", ok: null };
  const result = await upsertTenantFaqEntry({
    id: current.id,
    category: current.category,
    question: current.question,
    answer: current.answer,
    keywords: current.keywords,
    enabled,
    sortOrder: current.sortOrder,
  });
  if (result.error) return { error: result.error, ok: null };
  revalidatePath("/panel/whatsapp");
  return { error: null, ok: enabled ? "FAQ activa." : "FAQ pausada." };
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

export async function upsertTenantFaqAction(
  _prev: BotPanelState,
  formData: FormData,
): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return { error: "Sin permiso WhatsApp.", ok: null };
  const result = await upsertTenantFaqEntry({
    id: String(formData.get("id") || "").trim() || undefined,
    category: String(formData.get("category") || "general"),
    question: String(formData.get("question") || ""),
    answer: String(formData.get("answer") || ""),
    keywords: String(formData.get("keywords") || ""),
    enabled: formData.getAll("enabled").map(String).includes("1"),
    sortOrder: Number(formData.get("sortOrder") || 100),
  });
  if (result.error) return { error: result.error, ok: null };
  revalidatePath("/panel/whatsapp");
  return { error: null, ok: "FAQ guardada." };
}

export async function deleteTenantFaqAction(
  _prev: BotPanelState,
  formData: FormData,
): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return { error: "Sin permiso WhatsApp.", ok: null };
  const id = String(formData.get("id") || "").trim();
  if (!id) return { error: "Falta el id.", ok: null };
  const result = await deleteTenantFaqEntry(id);
  if (result.error) return { error: result.error, ok: null };
  revalidatePath("/panel/whatsapp");
  return { error: null, ok: "FAQ eliminada." };
}
