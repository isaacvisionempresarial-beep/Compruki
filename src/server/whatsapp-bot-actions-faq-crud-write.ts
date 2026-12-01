"use server";

import { revalidatePath } from "next/cache";
import { deleteTenantFaqEntry, upsertTenantFaqEntry } from "@/server/tenant-faq";
import { requireWaManage, type BotPanelState } from "@/server/whatsapp-bot-actions-shared";
import { readFaqEntryInput } from "@/server/whatsapp-bot-actions-faq-crud-fields";

export async function upsertTenantFaqAction(_prev: BotPanelState, formData: FormData): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return { error: "Sin permiso WhatsApp.", ok: null };
  const result = await upsertTenantFaqEntry(readFaqEntryInput(formData, access.tenantId));
  if (result.error) return { error: result.error, ok: null };
  revalidatePath("/panel/whatsapp");
  return { error: null, ok: "FAQ guardada." };
}

export async function deleteTenantFaqAction(_prev: BotPanelState, formData: FormData): Promise<BotPanelState> {
  const access = await requireWaManage();
  if (!access) return { error: "Sin permiso WhatsApp.", ok: null };
  const id = String(formData.get("id") || "").trim();
  if (!id) return { error: "Falta el id.", ok: null };
  const result = await deleteTenantFaqEntry(id, access.tenantId);
  if (result.error) return { error: result.error, ok: null };
  revalidatePath("/panel/whatsapp");
  return { error: null, ok: "FAQ eliminada." };
}
