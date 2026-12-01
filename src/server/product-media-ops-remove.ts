import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { PRODUCT_MEDIA_BUCKET, mediaObjectPrefix } from "@/server/product-media-keys";

const mediaBucket = () => createAdminSupabase().storage.from(PRODUCT_MEDIA_BUCKET);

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
