"use server";

import { revalidatePath } from "next/cache";
import {
  ensureDropiFaqSeeds,
  probeTenantFaqTable,
} from "@/server/tenant-faq";
import type { BotPanelState } from "@/server/whatsapp-bot-actions-shared";
import { requireWaManage } from "@/server/whatsapp-bot-actions-shared";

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
