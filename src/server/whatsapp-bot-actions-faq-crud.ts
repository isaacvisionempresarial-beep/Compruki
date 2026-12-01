"use server";

import { revalidatePath } from "next/cache";
import {
  deleteTenantFaqEntry,
  listTenantFaq,
  upsertTenantFaqEntry,
} from "@/server/tenant-faq";
import type { BotPanelState } from "@/server/whatsapp-bot-actions-shared";
import { requireWaManage } from "@/server/whatsapp-bot-actions-shared";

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
