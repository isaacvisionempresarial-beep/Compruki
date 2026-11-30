"use server";

import { revalidatePath } from "next/cache";
import { deleteTenantQuickReply, upsertTenantQuickReply } from "@/server/tenant-quick-replies";
import type { BotPanelState } from "@/server/whatsapp-bot-actions-shared";
import { requireWaManage } from "@/server/whatsapp-bot-actions-shared";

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