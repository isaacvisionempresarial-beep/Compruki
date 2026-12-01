"use server";

import { revalidatePath } from "next/cache";
import { deleteTenantFaqEntry, upsertTenantFaqEntry } from "@/server/tenant-faq";
import { requireWaManage, type BotPanelState } from "@/server/whatsapp-bot-actions-shared";
import { readFaqEntryInput } from "@/server/whatsapp-bot-actions-faq-crud-fields";

const finishFaq = (result: { error?: string | null }, ok: string): BotPanelState =>
  result.error ? { error: result.error, ok: null } : (revalidatePath("/panel/whatsapp"), { error: null, ok });

export async function upsertTenantFaqAction(_prev: BotPanelState, formData: FormData): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return { error: "Sin permiso WhatsApp.", ok: null };
  return finishFaq(await upsertTenantFaqEntry(readFaqEntryInput(formData, access.tenantId)), "FAQ guardada.");
}

export async function deleteTenantFaqAction(_prev: BotPanelState, formData: FormData): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return { error: "Sin permiso WhatsApp.", ok: null };
  const id = String(formData.get("id") || "").trim();
  if (!id) return { error: "Falta el id.", ok: null };
  return finishFaq(await deleteTenantFaqEntry(id, access.tenantId), "FAQ eliminada.");
}
