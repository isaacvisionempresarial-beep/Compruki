import { existsSync, readFileSync } from "node:fs";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  PRODUCT_MEDIA_BUCKET,
  localAssetPath,
  mediaObjectKey,
  type MediaContentType,
} from "@/server/product-media-keys";

export async function downloadProductMedia(
  productId: string,
  assetId: string,
  contentType: MediaContentType,
): Promise<{ type: MediaContentType; bytes: Buffer } | null> {
  const tenantId = await getPilotTenantId();
  const key = mediaObjectKey(tenantId, productId, assetId, contentType);
  const supabase = createAdminSupabase();
  const { data, error } = await supabase.storage.from(PRODUCT_MEDIA_BUCKET).download(key);

  if (!error && data) {
    const buffer = Buffer.from(await data.arrayBuffer());
    return { type: contentType, bytes: buffer };
  }

  // Fallback: archivos locales del piloto mientras se migra.
  const local = localAssetPath(productId, assetId);
  if (local && existsSync(local)) {
    return { type: contentType, bytes: readFileSync(local) };
  }

  // Si el content-type no coincide con la extensión subida, probar otras.
  if (contentType !== "video/mp4") {
    for (const type of ["image/jpeg", "image/png", "image/webp"] as const) {
      if (type === contentType) continue;
      const altKey = mediaObjectKey(tenantId, productId, assetId, type);
      const alt = await supabase.storage.from(PRODUCT_MEDIA_BUCKET).download(altKey);
      if (!alt.error && alt.data) {
        return { type, bytes: Buffer.from(await alt.data.arrayBuffer()) };
      }
    }
  }

  return null;
}
