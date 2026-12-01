import type { InboxOpsPressure } from "@/server/whatsapp-inbox-read-counts-types";
import { fetchInboxOpsPressureCounts } from "@/server/whatsapp-inbox-read-counts-pressure-queries";

/** Conteos WA del home: exactos en DB (no cortados al top-80 ni a un sample). */
export async function countInboxOpsPressure(
  tenantId: string,
  actorUserId: string,
  now = Date.now(),
): Promise<InboxOpsPressure> {
  try {
    return await fetchInboxOpsPressureCounts(tenantId, actorUserId, now);
  } catch {
    return {
      unread: 0,
      openChats: 0,
      freeChats: 0,
      myChats: 0,
      awaitingReply: 0,
      urgentWindow: 0,
      needsTemplate: 0,
      botQueue: 0,
    };
  }
}
