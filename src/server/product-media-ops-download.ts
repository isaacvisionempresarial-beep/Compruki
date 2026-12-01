import { existsSync, readFileSync } from "node:fs";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { PRODUCT_MEDIA_BUCKET, localAssetPath, mediaObjectKey, type MediaContentType } from "@/server/product-media-keys";
import { downloadAlternateMediaType } from "@/server/product-media-ops-download-alt";

export async function downloadProductMedia(productId: string, assetId: string, contentType: MediaContentType): Promise<{ type: MediaContentType; bytes: Buffer } | null> {
  const tenantId = await getPilotTenantId();
  const key = mediaObjectKey(tenantId, productId, assetId, contentType);
  const { data, error } = await createAdminSupabase().storage.from(PRODUCT_MEDIA_BUCKET).download(key);
  if (!error && data) return { type: contentType, bytes: Buffer.from(await data.arrayBuffer()) };
  // Fallback: archivos locales del piloto mientras se migra.
  const local = localAssetPath(productId, assetId);
  if (local && existsSync(local)) return { type: contentType, bytes: readFileSync(local) };
  return downloadAlternateMediaType(tenantId, productId, assetId, contentType);
}
