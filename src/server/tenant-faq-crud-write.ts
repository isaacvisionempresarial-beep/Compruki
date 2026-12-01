import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  FAQ_CATEGORIES,
  missingFaqTable,
  type FaqCategory,
} from "@/server/tenant-faq-types";

export { deleteTenantFaqEntry } from "@/server/tenant-faq-crud-write-delete";

export async function upsertTenantFaqEntry(input: {
  id?: string;
  tenantId?: string;
  category: string;
  question: string;
  answer: string;
  keywords?: string;
  enabled?: boolean;
  sortOrder?: number;
}): Promise<{ error: string | null; id: string | null }> {
  const tenantId = input.tenantId ?? (await getPilotTenantId());
  const category = FAQ_CATEGORIES.has(input.category as FaqCategory)
    ? (input.category as FaqCategory)
    : "general";
  const question = input.question.trim().slice(0, 240);
  const answer = input.answer.trim().slice(0, 1200);
  if (!question || !answer) return { error: "Pregunta y respuesta son obligatorias.", id: null };

  const supabase = createAdminSupabase();
  const payload = {
    tenant_id: tenantId,
    category,
    question,
    answer,
    keywords: (input.keywords ?? "").trim().slice(0, 400),
    enabled: input.enabled !== false,
    sort_order: Math.max(0, Math.min(9999, Number(input.sortOrder ?? 100) || 100)),
    updated_at: new Date().toISOString(),
  };

  if (input.id) {
    const { error } = await supabase
      .from("tenant_faq_entries")
      .update(payload)
      .eq("tenant_id", tenantId)
      .eq("id", input.id);
    if (error) {
      if (missingFaqTable(error.message)) {
        return { error: "Falta la migración 024_whatsapp_bot_faq.sql.", id: null };
      }
      return { error: error.message, id: null };
    }
    return { error: null, id: input.id };
  }

  const { data, error } = await supabase
    .from("tenant_faq_entries")
    .insert(payload)
    .select("id")
    .maybeSingle();
  if (error) {
    if (missingFaqTable(error.message)) {
      return { error: "Falta la migración 024_whatsapp_bot_faq.sql.", id: null };
    }
    return { error: error.message, id: null };
  }
  return { error: null, id: data?.id ? String(data.id) : null };
}
