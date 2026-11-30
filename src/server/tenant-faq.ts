import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";

export type FaqCategory =
  | "pedidos"
  | "envios"
  | "pagos"
  | "horarios"
  | "postventa"
  | "general";

export type TenantFaqEntry = {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  keywords: string;
  enabled: boolean;
  sortOrder: number;
  updatedAt: string;
};

const CATEGORIES = new Set<FaqCategory>([
  "pedidos",
  "envios",
  "pagos",
  "horarios",
  "postventa",
  "general",
]);

function mapRow(row: Record<string, unknown>): TenantFaqEntry {
  const categoryRaw = String(row.category ?? "general");
  const category = CATEGORIES.has(categoryRaw as FaqCategory)
    ? (categoryRaw as FaqCategory)
    : "general";
  return {
    id: String(row.id),
    category,
    question: String(row.question ?? ""),
    answer: String(row.answer ?? ""),
    keywords: String(row.keywords ?? ""),
    enabled: row.enabled !== false,
    sortOrder: Number(row.sort_order ?? 100),
    updatedAt: String(row.updated_at ?? ""),
  };
}

function missingFaqTable(message: string) {
  return /tenant_faq_entries|schema cache|does not exist/i.test(message);
}

function fold(raw: string) {
  return raw
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
}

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
      .order("created_at", { ascending: true });
    if (error) {
      if (missingFaqTable(error.message)) return [];
      throw new Error(error.message);
    }
    return (data ?? []).map((row) => mapRow(row as Record<string, unknown>));
  } catch {
    return [];
  }
}

export async function upsertTenantFaqEntry(input: {
  id?: string;
  category: string;
  question: string;
  answer: string;
  keywords?: string;
  enabled?: boolean;
  sortOrder?: number;
}): Promise<{ error: string | null; id: string | null }> {
  const tenantId = await getPilotTenantId();
  const category = CATEGORIES.has(input.category as FaqCategory)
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

export async function deleteTenantFaqEntry(id: string): Promise<{ error: string | null }> {
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
  const { error } = await supabase
    .from("tenant_faq_entries")
    .delete()
    .eq("tenant_id", tenantId)
    .eq("id", id);
  if (error) {
    if (missingFaqTable(error.message)) {
      return { error: "Falta la migración 024_whatsapp_bot_faq.sql." };
    }
    return { error: error.message };
  }
  return { error: null };
}

/** Mejor FAQ habilitada para el texto del cliente (keywords + pregunta). */
export function matchTenantFaq(
  entries: TenantFaqEntry[],
  raw: string,
): TenantFaqEntry | null {
  const q = fold(raw).trim();
  if (!q || entries.length === 0) return null;
  let best: { entry: TenantFaqEntry; score: number } | null = null;
  for (const entry of entries) {
    if (!entry.enabled || !entry.answer.trim()) continue;
    let score = 0;
    const keys = fold(entry.keywords)
      .split(/[,;|/]+/)
      .map((part) => part.trim())
      .filter(Boolean);
    for (const key of keys) {
      if (key.length >= 3 && q.includes(key)) score += key.length >= 6 ? 3 : 2;
    }
    const questionFold = fold(entry.question);
    for (const token of questionFold.split(/\s+/).filter((t) => t.length >= 4)) {
      if (q.includes(token)) score += 1;
    }
    if (score <= 0) continue;
    if (!best || score > best.score) best = { entry, score };
  }
  return best && best.score >= 2 ? best.entry : null;
}
