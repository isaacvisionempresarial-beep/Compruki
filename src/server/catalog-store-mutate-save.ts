import { randomUUID } from "node:crypto";
import { DEMO_USER } from "@/lib/demo-account";
import { validateProduct, type ProductDraft } from "@/lib/catalog";
import {
  emptyMedia,
  readProducts,
  writeProducts,
  type MediaUpdate,
} from "@/server/catalog-store-io";
import { buildSavedProduct } from "@/server/catalog-store-mutate-save-build";
import {
  applyAndUploadProductMedia,
  unlinkLocalRemovedAssets,
} from "@/server/catalog-store-mutate-save-media";

export async function saveProduct(
  draft: ProductDraft,
  actorName = DEMO_USER.name,
  media: MediaUpdate = emptyMedia(),
  historyLead = "",
) {
  const products = await readProducts();
  const error = validateProduct(draft, products);
  if (error) return { error, product: null };

  const current = draft.id ? products.find((product) => product.id === draft.id) : undefined;
  if (draft.id && !current) return { error: "Ese producto ya no está en el catálogo.", product: null };

  const productId = current?.id ?? `prd_${randomUUID().slice(0, 8)}`;
  const mediaResult = await applyAndUploadProductMedia(current, productId, media);
  if (mediaResult.error || !mediaResult.applied) return { error: mediaResult.error, product: null };

  const next = buildSavedProduct(draft, current, productId, mediaResult.applied, actorName, historyLead);
  const stored = current ? products.map((product) => (product.id === current.id ? next : product)) : [next, ...products];
  await writeProducts(stored);
  unlinkLocalRemovedAssets(next.id, mediaResult.applied.removes);
  return { error: null, product: next };
}
