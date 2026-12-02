import { countOpenFollowupOps } from "@/server/followups";
import { countInboxOpsPressure, countInboxUnreadConversations } from "@/server/whatsapp-inbox";
export const inboxCountPromises = (tenantId: string, actorUserId: string) => [
  countInboxOpsPressure(tenantId, actorUserId).catch(() => null), countInboxUnreadConversations(tenantId).catch(() => 0), countOpenFollowupOps(actorUserId).catch(() => null),
] as const;
export async function businessPhoneLabel(tenantId: string) { return (await import("@/server/whatsapp/connection")).resolveBusinessPhoneLabel(tenantId).catch(() => ""); }
