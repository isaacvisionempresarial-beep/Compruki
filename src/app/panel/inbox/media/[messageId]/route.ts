import { hasPermission, requirePanelAccess } from "@/server/panel-auth";
import { getInboxMessageById } from "@/server/whatsapp-inbox";
import { inboxMediaResponse } from "@/app/panel/inbox/media/[messageId]/route-fetch";

export async function GET(_request: Request, { params }: { params: Promise<{ messageId: string }> }) {
  const access = await requirePanelAccess();
  if (!hasPermission(access, "whatsapp_manage")) return new Response("Sin permiso", { status: 403 });
  const { messageId } = await params;
  const message = await getInboxMessageById(access.tenantId, messageId).catch(() => null);
  if (!message?.mediaId) return new Response("No encontrado", { status: 404 });
  return inboxMediaResponse(access.tenantId, message.id, message.mediaId);
}
