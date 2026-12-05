import { getPilotTenantId } from "@/server/tenant";
import { listTenantFaq } from "@/server/tenant-faq-crud";
import { addMissingFaqSeeds } from "@/server/tenant-faq-seeds-ensure-add";
import { syncGroupedPurchaseFaqAnswers } from "@/server/tenant-faq-seeds-ensure-sync-grouped";
import { syncShippingIncludedFaqAnswers } from "@/server/tenant-faq-seeds-ensure-sync-shipping";

/** Inserta FAQ Dropi faltantes y alinea copy de envío incluido / compras agrupadas. */
export async function ensureDropiFaqSeeds(tenantId?: string): Promise<{ added: number; total: number; error: string | null }> {
  const id = tenantId ?? (await getPilotTenantId());
  const existing = await listTenantFaq(id);
  const { added, total, lastError } = await addMissingFaqSeeds(id, existing);
  const synced = await syncShippingIncludedFaqAnswers(
    id,
    existing.map((row) => ({ id: row.id, question: row.question, answer: row.answer })),
  );
  const grouped = await syncGroupedPurchaseFaqAnswers(id);
  return { added, total, error: lastError ?? synced.error ?? grouped.error };
}
