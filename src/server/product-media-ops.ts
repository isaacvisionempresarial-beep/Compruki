import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  PRODUCT_MEDIA_BUCKET,
  mediaObjectKey,
  mediaObjectPrefix,
  type MediaContentType,
} from "@/server/product-media-keys";

export { downloadProductMedia } from "@/server/product-media-ops-download";

export async function uploadProductMedia(
  productId: string,
  assetId: string,
  bytes: Buffer,
  contentType: MediaContentType,
) {
  const tenantId = await getPilotTenantId();
  const key = mediaObjectKey(tenantId, productId, assetId, contentType);
  const supabase = createAdminSupabase();
  const { error } = await supabase.storage.from(PRODUCT_MEDIA_BUCKET).upload(key, bytes, {
    contentType,
    upsert: true,
  });
  if (error) {
    throw new Error(`No se pudo subir el archivo: ${error.message}`);
  }
  return key;
}

export async function removeProductMediaKeys(keys: string[]) {
  const unique = [...new Set(keys.filter(Boolean))];
  if (unique.length === 0) return;
  const supabase = createAdminSupabase();
  const { error } = await supabase.storage.from(PRODUCT_MEDIA_BUCKET).remove(unique);
  if (error) {
    throw new Error(`No se pudo borrar el archivo: ${error.message}`);
  }
}

export async function removeAllProductMedia(productId: string) {
  const tenantId = await getPilotTenantId();
  const prefix = mediaObjectPrefix(tenantId, productId);
  const supabase = createAdminSupabase();
  const { data, error } = await supabase.storage.from(PRODUCT_MEDIA_BUCKET).list(prefix, { limit: 100 });
  if (error) {
    throw new Error(`No se pudo listar archivos del producto: ${error.message}`);
  }
  const keys = (data ?? []).map((item) => `${prefix}/${item.name}`);
  await removeProductMediaKeys(keys);
}
