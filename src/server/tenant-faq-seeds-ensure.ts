import { getPilotTenantId } from "@/server/tenant";
import { listTenantFaq } from "@/server/tenant-faq-crud";
import { addMissingFaqSeeds } from "@/server/tenant-faq-seeds-ensure-add";
/** Inserta FAQ Dropi que aún no existan (por pregunta exacta). */
export async function ensureDropiFaqSeeds(tenantId?: string): Promise<{ added: number; total: number; error: string | null }> {
  const id = tenantId ?? (await getPilotTenantId()); const existing = await listTenantFaq(id);
  const { added, total, lastError } = await addMissingFaqSeeds(id, existing);
  return { added, total, error: lastError };
}
