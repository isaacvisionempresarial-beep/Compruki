import { createAdminSupabase } from "@/lib/supabase/admin";
import { DROPI_FAQ_SEEDS } from "@/server/tenant-faq-seeds-data";

const SHIPPING_COPY_QUESTIONS = new Set([
  "¿el flete está incluido en el precio?",
  "¿cuánto tarda un envío típico?",
  "¿cuánto tarda el envío?",
]);

/** Actualiza respuestas de FAQ de envío/flete cuando el seed ya cambió (p. ej. envío incluido). */
export async function syncShippingIncludedFaqAnswers(
  tenantId: string,
  existing: Array<{ id: string; question: string; answer: string }>,
): Promise<{ updated: number; error: string | null }> {
  const byQuestion = new Map(
    DROPI_FAQ_SEEDS.map((seed) => [seed.question.trim().toLowerCase(), seed.answer]),
  );
  // FAQ antigua de migración 024 (misma intención que el seed de tiempos).
  const typical = byQuestion.get("¿cuánto tarda un envío típico?");
  if (typical) byQuestion.set("¿cuánto tarda el envío?", typical);

  let updated = 0;
  let lastError: string | null = null;
  const supabase = createAdminSupabase();
  for (const row of existing) {
    const key = row.question.trim().toLowerCase();
    if (!SHIPPING_COPY_QUESTIONS.has(key)) continue;
    const next = byQuestion.get(key);
    if (!next || next === row.answer) continue;
    const { error } = await supabase
      .from("tenant_faq_entries")
      .update({ answer: next, updated_at: new Date().toISOString() })
      .eq("tenant_id", tenantId)
      .eq("id", row.id);
    if (error) {
      lastError = error.message;
      continue;
    }
    updated += 1;
  }
  return { updated, error: lastError };
}
