import { randomUUID } from "node:crypto";
import { existsSync, unlinkSync } from "node:fs";
import { DEMO_USER } from "@/lib/demo-account";
import { validateProduct, type ProductDraft } from "@/lib/catalog";
import {
  applyMedia,
  emptyMedia,
  readProducts,
  writeProducts,
  type MediaUpdate,
} from "@/server/catalog-store-io";
import { buildSavedProduct } from "@/server/catalog-store-mutate-save-build";
import {
  localAssetPath,
  mediaObjectKey,
  removeProductMediaKeys,
  uploadProductMedia,
} from "@/server/product-media";
import { getPilotTenantId } from "@/server/tenant";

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
  const applied = applyMedia(current, productId, media);
  if (applied.error) return { error: applied.error, product: null };

  const next = buildSavedProduct(draft, current, productId, applied, actorName, historyLead);

  try {
    for (const file of applied.writes) {
      await uploadProductMedia(next.id, file.assetId, file.bytes, file.contentType);
    }
    if (applied.removes.length > 0) {
      const tenantId = await getPilotTenantId();
      await removeProductMediaKeys(
        applied.removes.map((item) => mediaObjectKey(tenantId, next.id, item.assetId, item.contentType)),
      );
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "No se pudo guardar la media.";
    return { error: message, product: null };
  }

  const stored = current ? products.map((product) => (product.id === current.id ? next : product)) : [next, ...products];
  await writeProducts(stored);
  for (const item of applied.removes) {
    const local = localAssetPath(next.id, item.assetId);
    if (local && existsSync(local)) unlinkSync(local);
  }
  return { error: null, product: next };
}