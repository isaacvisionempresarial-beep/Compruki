import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { missingProductQuestionsTable } from "@/server/product-questions-types";

export { findOpenDuplicateProductQuestion } from "@/server/product-questions-read-probe-duplicate";

/** True si existe la tabla product_questions (migración 012). */
export async function probeProductQuestionsTable(): Promise<boolean> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { error } = await supabase
      .from("product_questions")
      .select("id")
      .eq("tenant_id", tenantId)
      .limit(1);
    if (!error) return true;
    return !missingProductQuestionsTable(error.message);
  } catch {
    return false;
  }
}
