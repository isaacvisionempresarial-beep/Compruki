"use server";

import { deleteTenantQuickReply, upsertTenantQuickReply } from "@/server/tenant-quick-replies";
import { requireWaManage, type BotPanelState } from "@/server/whatsapp-bot-actions-shared";
import { readQuickReplyForm } from "@/server/whatsapp-bot-actions-quick-form";
import { finishQuickReply, quickReplyDenied } from "@/server/whatsapp-bot-actions-quick-done";

export async function upsertTenantQuickReplyAction(_prev: BotPanelState, formData: FormData): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return quickReplyDenied;
  return finishQuickReply((await upsertTenantQuickReply(readQuickReplyForm(formData, access.tenantId))).error, "Respuesta rápida guardada.");
}

export async function deleteTenantQuickReplyAction(_prev: BotPanelState, formData: FormData): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return quickReplyDenied;
  const id = String(formData.get("id") || "").trim();
  if (!id) return { error: "Falta el id.", ok: null };
  return finishQuickReply((await deleteTenantQuickReply(id, access.tenantId)).error, "Respuesta rápida eliminada.");
}
