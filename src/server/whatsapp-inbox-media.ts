import { metaWaConfigured, requireMetaWaEnv } from "@/server/whatsapp/env";
import { downloadWhatsAppMedia } from "@/server/whatsapp/meta-client";
import {
  loadCachedInboxMedia,
  saveCachedInboxMedia,
} from "@/server/whatsapp-inbox-media-cache";

export {
  WHATSAPP_INBOX_MEDIA_BUCKET,
  loadCachedInboxMedia,
  saveCachedInboxMedia,
} from "@/server/whatsapp-inbox-media-cache";

/** Baja de Meta y guarda en cache (webhook / primer acceso). No lanza. */
export async function prefetchInboxMediaFromMeta(
  tenantId: string,
  messageId: string,
  mediaId: string,
) {
  if (!tenantId || !messageId || !mediaId.trim()) return;
  if (!metaWaConfigured()) return;
  const hit = await loadCachedInboxMedia(tenantId, messageId);
  if (hit) return;
  try {
    const file = await downloadWhatsAppMedia(requireMetaWaEnv(), mediaId);
    await saveCachedInboxMedia(tenantId, messageId, file.bytes, file.mimeType);
  } catch {
    // El proxy reintentará al abrir; no bloquea el webhook.
  }
}
