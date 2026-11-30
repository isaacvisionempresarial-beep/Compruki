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
  deleteTenantQuickReply,
  ensureQuickReplySeeds,
  listTenantQuickRepliesAll,
  probeTenantQuickRepliesTable,
  upsertTenantQuickReply,
} from "@/server/tenant-quick-replies";
import { runWhatsAppBotMaintenance } from "@/server/whatsapp-bot";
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
      quickReady: false,
      settings: null as Awaited<ReturnType<typeof readWhatsAppBotSettings>> | null,
      faq: [] as Awaited<ReturnType<typeof listTenantFaq>>,
      quickReplies: [] as Awaited<ReturnType<typeof listTenantQuickRepliesAll>>,
      seedNote: null as string | null,
    };
  }
  const [faqReady, quickReady] = await Promise.all([
    probeTenantFaqTable(),
    probeTenantQuickRepliesTable(),
  ]);
  let seedNote: string | null = null;
  if (faqReady) {
    const seeded = await ensureDropiFaqSeeds(access.tenantId).catch((err: unknown) => ({
      added: 0,
      total: 0,
      error: err instanceof Error ? err.message : "No se pudieron cargar FAQ Dropi.",
    }));
    if (seeded.added > 0) {
      seedNote = `Se agregaron ${seeded.added} FAQ Dropi (total ${seeded.total}).`;
    } else if (seeded.error) {
      seedNote = seeded.error;
    }
  }
  if (quickReady) {
    await ensureQuickReplySeeds(access.tenantId).catch(() => 0);
  }
  const [settings, faq, quickReplies] = await Promise.all([
    readWhatsAppBotSettings(access.tenantId),
    listTenantFaq(access.tenantId),
    listTenantQuickRepliesAll(access.tenantId),
  ]);
  return { canManage: true, faqReady, quickReady, settings, faq, quickReplies, seedNote };
}

export async function seedDropiFaqAction(
  _prev: BotPanelState,
  _formData: FormData,
): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return { error: "Sin permiso WhatsApp.", ok: null };
  const ready = await probeTenantFaqTable();
  if (!ready) return { error: "Falta la migración 024_whatsapp_bot_faq.sql.", ok: null };
  const seeded = await ensureDropiFaqSeeds(access.tenantId);
  revalidatePath("/panel/whatsapp");
  if (seeded.error && seeded.added === 0) {
    return { error: seeded.error, ok: null };
  }
  if (seeded.added === 0) {
    return {
      error: null,
      ok: `FAQ Dropi al día (${seeded.total} en total).`,
    };
  }
  return {
    error: null,
    ok: `Se agregaron ${seeded.added} FAQ Dropi (total ${seeded.total}).`,
  };
}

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
    tenantId: access.tenantId,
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
    tenantId: access.tenantId,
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
  const result = await deleteTenantFaqEntry(id, access.tenantId);
  if (result.error) return { error: result.error, ok: null };
  revalidatePath("/panel/whatsapp");
  return { error: null, ok: "FAQ eliminada." };
}

export async function upsertTenantQuickReplyAction(
  _prev: BotPanelState,
  formData: FormData,
): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return { error: "Sin permiso WhatsApp.", ok: null };
  const result = await upsertTenantQuickReply({
    id: String(formData.get("id") || "").trim() || undefined,
    tenantId: access.tenantId,
    category: String(formData.get("category") || "general"),
    label: String(formData.get("label") || ""),
    body: String(formData.get("body") || ""),
    enabled: formData.getAll("enabled").map(String).includes("1"),
    sortOrder: Number(formData.get("sortOrder") || 100),
  });
  if (result.error) return { error: result.error, ok: null };
  revalidatePath("/panel/whatsapp");
  revalidatePath("/panel/inbox");
  return { error: null, ok: "Respuesta rápida guardada." };
}

export async function deleteTenantQuickReplyAction(
  _prev: BotPanelState,
  formData: FormData,
): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return { error: "Sin permiso WhatsApp.", ok: null };
  const id = String(formData.get("id") || "").trim();
  if (!id) return { error: "Falta el id.", ok: null };
  const result = await deleteTenantQuickReply(id, access.tenantId);
  if (result.error) return { error: result.error, ok: null };
  revalidatePath("/panel/whatsapp");
  revalidatePath("/panel/inbox");
  return { error: null, ok: "Respuesta rápida eliminada." };
}
