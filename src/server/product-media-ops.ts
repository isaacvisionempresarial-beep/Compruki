import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { PRODUCT_MEDIA_BUCKET, mediaObjectKey, mediaObjectPrefix, type MediaContentType } from "@/server/product-media-keys";

export { downloadProductMedia } from "@/server/product-media-ops-download";

const mediaBucket = () => createAdminSupabase().storage.from(PRODUCT_MEDIA_BUCKET);

export async function uploadProductMedia(productId: string, assetId: string, bytes: Buffer, contentType: MediaContentType) {
  const key = mediaObjectKey(await getPilotTenantId(), productId, assetId, contentType);
  const { error } = await mediaBucket().upload(key, bytes, { contentType, upsert: true });
  if (error) throw new Error(`No se pudo subir el archivo: ${error.message}`);
  return key;
}

export async function removeProductMediaKeys(keys: string[]) {
  const unique = [...new Set(keys.filter(Boolean))];
  if (unique.length === 0) return;
  const { error } = await mediaBucket().remove(unique);
  if (error) throw new Error(`No se pudo borrar el archivo: ${error.message}`);
}

export async function removeAllProductMedia(productId: string) {
  const prefix = mediaObjectPrefix(await getPilotTenantId(), productId);
  const { data, error } = await mediaBucket().list(prefix, { limit: 100 });
  if (error) throw new Error(`No se pudo listar archivos del producto: ${error.message}`);
  await removeProductMediaKeys((data ?? []).map((item) => `${prefix}/${item.name}`));
}
