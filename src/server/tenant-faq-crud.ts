import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  FAQ_CATEGORIES,
  mapFaqRow,
  missingFaqTable,
  type FaqCategory,
  type TenantFaqEntry,
} from "@/server/tenant-faq-types";

export async function probeTenantFaqTable(): Promise<boolean> {
  try {
    const supabase = createAdminSupabase();
    const { error } = await supabase.from("tenant_faq_entries").select("id").limit(1);
    if (!error) return true;
    return !missingFaqTable(error.message);
  } catch {
    return false;
  }
}

export async function listTenantFaq(tenantId?: string): Promise<TenantFaqEntry[]> {
  try {
    const id = tenantId ?? (await getPilotTenantId());
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("tenant_faq_entries")
      .select("id, category, question, answer, keywords, enabled, sort_order, updated_at")
      .eq("tenant_id", id)
      .order("sort_order", { ascending: true })
      .limit(500);
    if (error) {
      if (missingFaqTable(error.message)) return [];
      throw new Error(error.message);
    }
    return (data ?? []).map((row) => mapFaqRow(row as Record<string, unknown>));
  } catch {
    return [];
  }
}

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

export async function deleteTenantFaqEntry(
  id: string,
  tenantId?: string,
): Promise<{ error: string | null }> {
  const tid = tenantId ?? (await getPilotTenantId());
  const supabase = createAdminSupabase();
  const { error } = await supabase
    .from("tenant_faq_entries")
    .delete()
    .eq("tenant_id", tid)
    .eq("id", id);
  if (error) {
    if (missingFaqTable(error.message)) {
      return { error: "Falta la migración 024_whatsapp_bot_faq.sql." };
    }
    return { error: error.message };
  }
  return { error: null };
}

