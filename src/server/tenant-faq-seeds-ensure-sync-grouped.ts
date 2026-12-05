import { groupedPurchaseFaqAnswer } from "@/lib/grouped-purchase-math";
import type { GroupedPurchaseSettings } from "@/lib/grouped-purchase-types";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getGroupedPurchaseSettings } from "@/server/grouped-purchase-settings";

export const GROUPED_PURCHASE_FAQ_QUESTION = "¿Hay descuento si pido varios productos juntos?";

/** Alinea la FAQ de compras agrupadas con el parámetro actual. */
export async function syncGroupedPurchaseFaqAnswers(
  tenantId: string,
  settings?: GroupedPurchaseSettings,
): Promise<{ updated: number; error: string | null }> {
  const current = settings ?? (await getGroupedPurchaseSettings(tenantId));
  const next = groupedPurchaseFaqAnswer(current);
  const supabase = createAdminSupabase();
  const { data, error } = await supabase
    .from("tenant_faq_entries")
    .select("id, answer")
    .eq("tenant_id", tenantId)
    .ilike("question", GROUPED_PURCHASE_FAQ_QUESTION);
  if (error) return { updated: 0, error: error.message };
  let updated = 0;
  let lastError: string | null = null;
  for (const row of data ?? []) {
    if (row.answer === next) continue;
    const { error: updateError } = await supabase
      .from("tenant_faq_entries")
      .update({ answer: next, updated_at: new Date().toISOString() })
      .eq("tenant_id", tenantId)
      .eq("id", row.id);
    if (updateError) {
      lastError = updateError.message;
      continue;
    }
    updated += 1;
  }
  return { updated, error: lastError };
}
