import { emptyMedia } from "@/server/catalog-store-io";
import { getProductBySku } from "@/server/catalog-store-read";
import { saveProduct } from "@/server/catalog-store-mutate";
import type { ContentDraftApplyInput } from "@/server/catalog-store-content-types";
import { proposeDraftFields } from "@/server/catalog-store-content-shared";
import { contentDraftLead, productToContentDraft } from "@/server/catalog-store-content-apply-draft";

export { appendProductAnswerLine } from "@/server/catalog-store-content-apply-answer";

/** Aplica un borrador aprobado al catálogo local (escritura supervisada). */
export async function applyApprovedContentDraft(input: ContentDraftApplyInput, actorName: string): Promise<{ error: string | null; applied: boolean }> {
  const product = await getProductBySku(input.sku);
  if (!product) return { error: `No encontré ${input.sku} en el catálogo local.`, applied: false };
  const proposed = proposeDraftFields(product, input);
  if ((["title", "description", "highlights", "answers"] as const).every((key) => proposed[key].trim() === product[key].trim())) return { error: null, applied: false };
  const result = await saveProduct(productToContentDraft(product, proposed), actorName, emptyMedia(), contentDraftLead(input.channel));
  if (result.error || !result.product) return { error: result.error ?? "No se pudo aplicar el borrador al catálogo.", applied: false };
  return { error: null, applied: true };
}
