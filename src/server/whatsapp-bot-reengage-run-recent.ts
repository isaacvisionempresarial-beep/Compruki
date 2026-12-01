import { listInboxMessages } from "@/server/whatsapp-inbox";
import { BOT_ACTOR } from "@/server/whatsapp-bot-core";

/** true si el último saliente fue de un humano o el bot escribió hace menos de 1 h. */
export async function recentOutboundBlocksReengage(tenantId: string, conversationId: string): Promise<boolean> {
  const messages = await listInboxMessages(tenantId, conversationId, 20).catch(() => []);
  const lastOutbound = [...messages].reverse().find((m) => m.direction === "outbound");
  if (lastOutbound && lastOutbound.createdBy !== BOT_ACTOR) return true;
  return (
    lastOutbound?.createdBy === BOT_ACTOR &&
    Date.now() - new Date(lastOutbound.createdAt).getTime() < 60 * 60 * 1000
  );
}
