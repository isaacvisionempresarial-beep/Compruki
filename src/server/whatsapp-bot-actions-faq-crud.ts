"use server";

import { revalidatePath } from "next/cache";
import {
  listTenantFaq,
  upsertTenantFaqEntry,
} from "@/server/tenant-faq";
import type { BotPanelState } from "@/server/whatsapp-bot-actions-shared";
import { requireWaManage } from "@/server/whatsapp-bot-actions-shared";

export {
  deleteTenantFaqAction,
  upsertTenantFaqAction,
} from "@/server/whatsapp-bot-actions-faq-crud-write";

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
