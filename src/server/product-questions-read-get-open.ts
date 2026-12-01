import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  mapProductQuestionRow,
  PRODUCT_QUESTION_SELECT,
  type ProductQuestionRow,
} from "@/server/product-questions-types";

export async function getOpenProductQuestion(id: string): Promise<ProductQuestionRow | null> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("product_questions")
      .select(PRODUCT_QUESTION_SELECT)
      .eq("tenant_id", tenantId)
      .eq("id", id)
      .eq("status", "open")
      .maybeSingle();

    if (error || !data) return null;
    return mapProductQuestionRow(data as Record<string, unknown>);
  } catch {
    return null;
  }
}
