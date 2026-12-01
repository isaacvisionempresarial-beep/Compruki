import type { CatalogProduct } from "@/lib/catalog";
import { applyMedia, type MediaUpdate } from "@/server/catalog-store-io";
import { mediaObjectKey, removeProductMediaKeys, uploadProductMedia } from "@/server/product-media";
import { getPilotTenantId } from "@/server/tenant";

export { unlinkLocalRemovedAssets } from "@/server/catalog-store-mutate-save-media-unlink";

export async function applyAndUploadProductMedia(
  current: CatalogProduct | undefined,
  productId: string,
  media: MediaUpdate,
) {
  const applied = applyMedia(current, productId, media);
  if (applied.error) return { error: applied.error, applied: null as null };

  try {
    for (const file of applied.writes) {
      await uploadProductMedia(productId, file.assetId, file.bytes, file.contentType);
    }
    if (applied.removes.length > 0) {
      const tenantId = await getPilotTenantId();
      await removeProductMediaKeys(
        applied.removes.map((item) => mediaObjectKey(tenantId, productId, item.assetId, item.contentType)),
      );
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "No se pudo guardar la media.";
    return { error: message, applied: null as null };
  }
  return { error: null as null, applied };
}
