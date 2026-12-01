import { createAdminSupabase } from "@/lib/supabase/admin";
import { PRODUCT_MEDIA_BUCKET, mediaObjectKey, type MediaContentType } from "@/server/product-media-keys";

/** Si el content-type no coincide con la extensión subida, probar otras. */
export async function downloadAlternateMediaType(tenantId: string, productId: string, assetId: string, contentType: MediaContentType): Promise<{ type: MediaContentType; bytes: Buffer } | null> {
  if (contentType === "video/mp4") return null;
  const supabase = createAdminSupabase();
  for (const type of ["image/jpeg", "image/png", "image/webp"] as const) {
    if (type === contentType) continue;
    const alt = await supabase.storage.from(PRODUCT_MEDIA_BUCKET).download(mediaObjectKey(tenantId, productId, assetId, type));
    if (!alt.error && alt.data) return { type, bytes: Buffer.from(await alt.data.arrayBuffer()) };
  }
  return null;
}
