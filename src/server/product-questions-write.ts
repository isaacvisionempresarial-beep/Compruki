import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { findOpenDuplicateProductQuestion } from "@/server/product-questions-read";
import {
  mapProductQuestionRow,
  missingProductQuestionsTable,
  PRODUCT_QUESTION_SELECT,
  type ProductQuestionRow,
} from "@/server/product-questions-types";

export async function createProductQuestion(input: {
  productSku: string;
  question: string;
  autoReply: string;
}): Promise<{ error: string | null; id: string | null; duplicate: boolean }> {
  const duplicate = await findOpenDuplicateProductQuestion(input.productSku, input.question);
  if (duplicate) {
    return { error: null, id: duplicate.id, duplicate: true };
  }

  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("product_questions")
      .insert({
        tenant_id: tenantId,
        product_sku: input.productSku.trim().toUpperCase().slice(0, 40),
        question: input.question.trim().replace(/\s+/g, " ").slice(0, 200),
        auto_reply: input.autoReply.trim().slice(0, 500),
        status: "open",
      })
      .select("id")
      .single();

    if (error) {
      return {
        error: missingProductQuestionsTable(error.message)
          ? "Falta product_questions. Ejecuta supabase/migrations/012_product_questions.sql."
          : error.message,
        id: null,
        duplicate: false,
      };
    }
    return { error: null, id: data?.id ? String(data.id) : null, duplicate: false };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo guardar la pregunta.",
      id: null,
      duplicate: false,
    };
  }
}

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
      return {
        error: missingProductQuestionsTable(error.message)
          ? "Falta product_questions. Ejecuta supabase/migrations/012_product_questions.sql."
          : error.message,
        row: null,
      };
    }
    if (!data) return { error: "Esa pregunta ya no está abierta.", row: null };
    return { error: null, row: mapProductQuestionRow(data as Record<string, unknown>) };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo resolver la pregunta.",
      row: null,
    };
  }
}