import type { InboxOpsPressure } from "@/server/whatsapp-inbox-read-counts-types";
import { queryInboxOpsPressureRows } from "@/server/whatsapp-inbox-read-counts-pressure-fetch";

export async function fetchInboxOpsPressureCounts(
  tenantId: string,
  actorUserId: string,
  now: number,
): Promise<InboxOpsPressure> {
  const empty: InboxOpsPressure = {
    unread: 0,
    openChats: 0,
    freeChats: 0,
    myChats: 0,
    awaitingReply: 0,
    urgentWindow: 0,
    needsTemplate: 0,
    botQueue: 0,
  };
  const [unread, openChats, freeChats, myChats, awaitingExact, urgentExact, templateExact, botExact] =
    await queryInboxOpsPressureRows(tenantId, actorUserId, now);

  if (
    openChats.error &&
    freeChats.error &&
    myChats.error &&
    awaitingExact.error &&
    urgentExact.error &&
    templateExact.error
  ) {
    return { ...empty, unread };
  }

  return {
    unread,
    openChats: openChats.count ?? 0,
    freeChats: freeChats.count ?? 0,
    myChats: typeof myChats.count === "number" ? myChats.count : 0,
    awaitingReply: awaitingExact.count ?? 0,
    urgentWindow: urgentExact.count ?? 0,
    needsTemplate: templateExact.count ?? 0,
    botQueue: botExact.error ? 0 : (botExact.count ?? 0),
  };
}
