"use server";
import { deleteTenantFaqEntry, upsertTenantFaqEntry } from "@/server/tenant-faq";
import { requireWaManage, type BotPanelState } from "@/server/whatsapp-bot-actions-shared";
import { readFaqEntryInput } from "@/server/whatsapp-bot-actions-faq-crud-fields";
import { finishFaq } from "@/server/whatsapp-bot-actions-faq-crud-finish";
export async function upsertTenantFaqAction(_prev: BotPanelState, formData: FormData): Promise<BotPanelState> {
  const access = await requireWaManage(); if (!access) return { error: "Sin permiso WhatsApp.", ok: null };
  return finishFaq(await upsertTenantFaqEntry(readFaqEntryInput(formData, access.tenantId)), "FAQ guardada.");
}
export async function deleteTenantFaqAction(_prev: BotPanelState, formData: FormData): Promise<BotPanelState> {
  const access = await requireWaManage(); if (!access) return { error: "Sin permiso WhatsApp.", ok: null };
  const id = String(formData.get("id") || "").trim(); if (!id) return { error: "Falta el id.", ok: null };
  return finishFaq(await deleteTenantFaqEntry(id, access.tenantId), "FAQ eliminada.");
}
