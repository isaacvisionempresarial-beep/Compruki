import { randomUUID } from "node:crypto";
import type { CatalogProduct, ProductDraft } from "@/lib/catalog";
import { writeProducts, type MediaUpdate } from "@/server/catalog-store-io";
import { buildSavedProduct } from "@/server/catalog-store-mutate-save-build";
import { applyAndUploadProductMedia, unlinkLocalRemovedAssets } from "@/server/catalog-store-mutate-save-media";

export async function persistSavedProduct(draft: ProductDraft, products: CatalogProduct[], current: CatalogProduct | undefined, actorName: string, media: MediaUpdate, historyLead: string) {
  const productId = current?.id ?? `prd_${randomUUID().slice(0, 8)}`, mediaResult = await applyAndUploadProductMedia(current, productId, media);
  if (mediaResult.error || !mediaResult.applied) return { error: mediaResult.error, product: null };
  const next = buildSavedProduct(draft, current, productId, mediaResult.applied, actorName, historyLead);
  await writeProducts(current ? products.map((product) => (product.id === current.id ? next : product)) : [next, ...products]);
  unlinkLocalRemovedAssets(next.id, mediaResult.applied.removes); return { error: null, product: next };
}
