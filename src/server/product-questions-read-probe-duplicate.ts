import { normalizeProductQuestionKey } from "@/lib/product-question-key";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  mapProductQuestionRow,
  PRODUCT_QUESTION_SELECT,
  type ProductQuestionRow,
} from "@/server/product-questions-types";

export async function findOpenDuplicateProductQuestion(
  productSku: string,
  question: string,
): Promise<ProductQuestionRow | null> {
  const sku = productSku.trim().toUpperCase().slice(0, 40);
  const key = normalizeProductQuestionKey(question);
  if (!sku || !key) return null;

  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("product_questions")
      .select(PRODUCT_QUESTION_SELECT)
      .eq("tenant_id", tenantId)
      .eq("product_sku", sku)
      .eq("status", "open")
      .order("created_at", { ascending: false })
      .limit(40);

    if (error || !data) return null;
    return (
      data
        .map((row) => mapProductQuestionRow(row as Record<string, unknown>))
        .find((row) => normalizeProductQuestionKey(row.question) === key) ?? null
    );
  } catch {
    return null;
  }
}
