import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  mapProductQuestionRow,
  missingProductQuestionsTable,
  PRODUCT_QUESTION_SELECT,
  type ProductQuestionRow,
} from "@/server/product-questions-types";

export async function listOpenProductQuestions(limit = 8): Promise<ProductQuestionRow[]> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("product_questions")
      .select(PRODUCT_QUESTION_SELECT)
      .eq("tenant_id", tenantId)
      .eq("status", "open")
      .order("created_at", { ascending: false })
      .limit(Math.min(20, Math.max(1, limit)));

    if (error) {
      if (missingProductQuestionsTable(error.message)) return [];
      return [];
    }
    return (data ?? []).map((row) => mapProductQuestionRow(row as Record<string, unknown>));
  } catch {
    return [];
  }
}

/** Conteos de preguntas abiertas por SKU (lista de catálogo). */
export async function listOpenProductQuestionCountBySku(): Promise<Record<string, number>> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("product_questions")
      .select("product_sku")
      .eq("tenant_id", tenantId)
      .eq("status", "open");

    if (error) {
      if (missingProductQuestionsTable(error.message)) return {};
      return {};
    }

    const counts: Record<string, number> = {};
    for (const row of data ?? []) {
      const sku = String((row as { product_sku?: string }).product_sku ?? "")
        .trim()
        .toUpperCase();
      if (!sku) continue;
      counts[sku] = (counts[sku] ?? 0) + 1;
    }
    return counts;
  } catch {
    return {};
  }
}

export async function listOpenProductQuestionsForSku(sku: string, limit = 12): Promise<ProductQuestionRow[]> {
  const normalized = sku.trim().toUpperCase();
  if (!normalized) return [];
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("product_questions")
      .select(PRODUCT_QUESTION_SELECT)
      .eq("tenant_id", tenantId)
      .eq("product_sku", normalized)
      .eq("status", "open")
      .order("created_at", { ascending: false })
      .limit(Math.min(20, Math.max(1, limit)));

    if (error) {
      if (missingProductQuestionsTable(error.message)) return [];
      return [];
    }
    return (data ?? []).map((row) => mapProductQuestionRow(row as Record<string, unknown>));
  } catch {
    return [];
  }
}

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