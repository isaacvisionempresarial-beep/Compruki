import { hasPermission, requirePanelAccess } from "@/server/panel-auth";
import { getInboxMessageById } from "@/server/whatsapp-inbox";
import { loadCachedInboxMedia, saveCachedInboxMedia } from "@/server/whatsapp-inbox-media";
import { requireMetaWaEnv } from "@/server/whatsapp/env";
import { downloadWhatsAppMedia } from "@/server/whatsapp/meta-client";
import { mediaErrorResponse } from "@/app/panel/inbox/media/[messageId]/route-error";
import { mediaResponse } from "@/app/panel/inbox/media/[messageId]/route-response";

export async function GET(_request: Request, { params }: { params: Promise<{ messageId: string }> }) {
  const access = await requirePanelAccess();
  if (!hasPermission(access, "whatsapp_manage")) return new Response("Sin permiso", { status: 403 });
  const { messageId } = await params;
  const message = await getInboxMessageById(access.tenantId, messageId).catch(() => null);
  if (!message?.mediaId) return new Response("No encontrado", { status: 404 });

  const cached = await loadCachedInboxMedia(access.tenantId, message.id);
  if (cached) return mediaResponse(cached.bytes, cached.mimeType, true);

  try {
    const env = requireMetaWaEnv();
    const file = await downloadWhatsAppMedia(env, message.mediaId);
    await saveCachedInboxMedia(access.tenantId, message.id, file.bytes, file.mimeType);
    return mediaResponse(file.bytes, file.mimeType, false);
  } catch (error) {
    return mediaErrorResponse(error);
  }
}
