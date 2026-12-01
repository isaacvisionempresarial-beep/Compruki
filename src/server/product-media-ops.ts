import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { PRODUCT_MEDIA_BUCKET, mediaObjectKey, type MediaContentType } from "@/server/product-media-keys";

export { downloadProductMedia } from "@/server/product-media-ops-download";
export { removeAllProductMedia, removeProductMediaKeys } from "@/server/product-media-ops-remove";

export async function uploadProductMedia(productId: string, assetId: string, bytes: Buffer, contentType: MediaContentType) {
  const key = mediaObjectKey(await getPilotTenantId(), productId, assetId, contentType);
  const { error } = await createAdminSupabase().storage.from(PRODUCT_MEDIA_BUCKET).upload(key, bytes, { contentType, upsert: true });
  if (error) throw new Error(`No se pudo subir el archivo: ${error.message}`);
  return key;
}
