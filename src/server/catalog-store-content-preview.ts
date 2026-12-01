import { readProducts } from "@/server/catalog-store-io";
import { getProductBySku } from "@/server/catalog-store-read";
import type { ContentDraftApplyInput, ContentDraftComparison } from "@/server/catalog-store-content-types";
import { compareDraftToProduct } from "@/server/catalog-store-content-shared";

/** Calcula el texto que quedaría en catálogo si se aprueba el borrador. */
export async function previewContentDraftAgainstCatalog(
  input: ContentDraftApplyInput,
): Promise<ContentDraftComparison> {
  return compareDraftToProduct(await getProductBySku(input.sku), input);
}

/** Una sola lectura del catálogo para varios borradores pendientes. */
export async function previewContentDraftsAgainstCatalog(
  inputs: ContentDraftApplyInput[],
): Promise<ContentDraftComparison[]> {
  if (inputs.length === 0) return [];
  const products = await readProducts();
  const bySku = new Map(products.map((product) => [product.sku, product]));
  return inputs.map((input) => compareDraftToProduct(bySku.get(input.sku.trim().toUpperCase()) ?? null, input));
}