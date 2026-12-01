import { loadCachedInboxMedia, saveCachedInboxMedia } from "@/server/whatsapp-inbox-media";
import { requireMetaWaEnv } from "@/server/whatsapp/env";
import { downloadWhatsAppMedia } from "@/server/whatsapp/meta-client";
import { mediaErrorResponse } from "@/app/panel/inbox/media/[messageId]/route-error";
import { mediaResponse } from "@/app/panel/inbox/media/[messageId]/route-response";

export async function inboxMediaResponse(tenantId: string, messageId: string, mediaId: string) {
  const cached = await loadCachedInboxMedia(tenantId, messageId);
  if (cached) return mediaResponse(cached.bytes, cached.mimeType, true);

  try {
    const env = requireMetaWaEnv();
    const file = await downloadWhatsAppMedia(env, mediaId);
    await saveCachedInboxMedia(tenantId, messageId, file.bytes, file.mimeType);
    return mediaResponse(file.bytes, file.mimeType, false);
  } catch (error) {
    return mediaErrorResponse(error);
  }
}
