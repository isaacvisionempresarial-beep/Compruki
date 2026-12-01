"use server";

import { revalidatePath } from "next/cache";
import { deleteTenantQuickReply, upsertTenantQuickReply } from "@/server/tenant-quick-replies";
import { requireWaManage, type BotPanelState } from "@/server/whatsapp-bot-actions-shared";
import { readQuickReplyForm } from "@/server/whatsapp-bot-actions-quick-form";

function refreshQuickReplies() { revalidatePath("/panel/whatsapp"); revalidatePath("/panel/inbox"); }

export async function upsertTenantQuickReplyAction(_prev: BotPanelState, formData: FormData): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return { error: "Sin permiso WhatsApp.", ok: null };
  const result = await upsertTenantQuickReply(readQuickReplyForm(formData, access.tenantId));
  if (result.error) return { error: result.error, ok: null };
  refreshQuickReplies();
  return { error: null, ok: "Respuesta rápida guardada." };
}

export async function deleteTenantQuickReplyAction(_prev: BotPanelState, formData: FormData): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return { error: "Sin permiso WhatsApp.", ok: null };
  const id = String(formData.get("id") || "").trim();
  if (!id) return { error: "Falta el id.", ok: null };
  const result = await deleteTenantQuickReply(id, access.tenantId);
  if (result.error) return { error: result.error, ok: null };
  refreshQuickReplies();
  return { error: null, ok: "Respuesta rápida eliminada." };
}
