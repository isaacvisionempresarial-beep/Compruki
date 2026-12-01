import { getProductBySku, listPublicProducts } from "@/server/catalog-store";
import type { SendProductQuestionState } from "@/server/product-question-actions-types";

export async function loadPublishedProduct(
  sku: string,
): Promise<{ product: NonNullable<Awaited<ReturnType<typeof getProductBySku>>> } | { fail: SendProductQuestionState }> {
  const product = await getProductBySku(sku);
  if (!product || !product.published) {
    return { fail: { error: "Ese producto ya no está publicado.", message: null } };
  }
  const publicOk = (await listPublicProducts()).some((item) => item.sku === sku);
  if (!publicOk) return { fail: { error: "Ese producto ya no está en la tienda.", message: null } };
  return { product };
}
