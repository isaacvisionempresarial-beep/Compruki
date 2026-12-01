import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  mapProductQuestionRow,
  missingProductQuestionsTable,
  PRODUCT_QUESTION_SELECT,
  type ProductQuestionRow,
} from "@/server/product-questions-types";

export async function resolveProductQuestion(input: {
  id: string;
  status: "answered" | "dismissed";
  answeredLine?: string;
  resolvedBy: string;
}): Promise<{ error: string | null; row: ProductQuestionRow | null }> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("product_questions")
      .update({
        status: input.status,
        answered_line: (input.answeredLine ?? "").trim().slice(0, 400),
        resolved_by: input.resolvedBy.trim().slice(0, 120),
        resolved_at: new Date().toISOString(),
      })
      .eq("tenant_id", tenantId)
      .eq("id", input.id)
      .eq("status", "open")
      .select(PRODUCT_QUESTION_SELECT)
      .maybeSingle();

    if (error) {
      const missing = missingProductQuestionsTable(error.message);
      const hint = "Falta product_questions. Ejecuta supabase/migrations/012_product_questions.sql.";
      return { error: missing ? hint : error.message, row: null };
    }
    if (!data) return { error: "Esa pregunta ya no está abierta.", row: null };
    return { error: null, row: mapProductQuestionRow(data as Record<string, unknown>) };
  } catch (error) {
    const message = error instanceof Error ? error.message : "No se pudo resolver la pregunta.";
    return { error: message, row: null };
  }
}
