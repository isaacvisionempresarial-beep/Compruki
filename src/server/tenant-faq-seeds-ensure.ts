import { getPilotTenantId } from "@/server/tenant";
import { listTenantFaq, upsertTenantFaqEntry } from "@/server/tenant-faq-crud";
import { DROPI_FAQ_SEEDS } from "@/server/tenant-faq-seeds-data";

/** Inserta FAQ Dropi que aún no existan (por pregunta exacta). */
export async function ensureDropiFaqSeeds(
  tenantId?: string,
): Promise<{ added: number; total: number; error: string | null }> {
  const id = tenantId ?? (await getPilotTenantId());
  const existing = await listTenantFaq(id);
  const known = new Set(existing.map((row) => row.question.trim().toLowerCase()));
  let added = 0;
  let lastError: string | null = null;
  for (const seed of DROPI_FAQ_SEEDS) {
    if (known.has(seed.question.trim().toLowerCase())) continue;
    const result = await upsertTenantFaqEntry({
      tenantId: id,
      category: seed.category,
      question: seed.question,
      answer: seed.answer,
      keywords: seed.keywords,
      enabled: true,
      sortOrder: seed.sortOrder,
    });
    if (result.error) {
      lastError = result.error;
      continue;
    }
    added += 1;
    known.add(seed.question.trim().toLowerCase());
  }
  return { added, total: known.size, error: lastError };
}