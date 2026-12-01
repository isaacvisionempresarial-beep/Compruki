import { saveProduct, type getCatalogProductById } from "@/server/catalog-store";
import { savedProductMessage } from "@/server/catalog-actions-shared";
import type { SaveProductState } from "@/server/catalog-actions-types";
import { finishSavedProduct } from "@/server/catalog-actions-save-finish";

type SaveArgs = Parameters<typeof saveProduct>;

export async function runProductSave(
  formData: FormData, draft: SaveArgs[0], actorName: string, media: SaveArgs[2], before: Awaited<ReturnType<typeof getCatalogProductById>>,
): Promise<SaveProductState> {
  const result = await saveProduct(draft, actorName, media);
  if (result.error || !result.product) return { error: result.error ?? "No se pudo guardar el producto.", productId: null, message: null };
  finishSavedProduct(formData, result.product.sku);
  return { error: null, productId: result.product.id, message: savedProductMessage(before, result.product) };
}
