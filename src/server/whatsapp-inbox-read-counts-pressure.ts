import { createAdminSupabase } from "@/lib/supabase/admin";
import { CUSTOMER_WINDOW_MS } from "@/server/whatsapp-inbox-core";
import { countInboxUnread } from "@/server/whatsapp-inbox-read-counts-simple";
import type { InboxOpsPressure } from "@/server/whatsapp-inbox-read-counts-types";

const URGENT_WINDOW_LEFT_MS = 2 * 60 * 60 * 1000;

/** Conteos WA del home: exactos en DB (no cortados al top-80 ni a un sample). */
export async function countInboxOpsPressure(
  tenantId: string,
  actorUserId: string,
  now = Date.now(),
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
  try {
    const supabase = createAdminSupabase();
    const openCount = () =>
      supabase
        .from("whatsapp_conversations")
        .select("id", { count: "exact", head: true })
        .eq("tenant_id", tenantId)
        .neq("status", "closed");
    const awaitingCount = () => openCount().eq("last_direction", "inbound");
    // Ventana Meta: left = last_message_at + 24h − now.
    // Urgente: 0 < left < 2h → (now−24h) < last_message_at < (now−22h).
    // Plantilla: left ≤ 0 → last_message_at ≤ now−24h (o vacío).
    const windowClosedAt = new Date(now - CUSTOMER_WINDOW_MS).toISOString();
    const urgentBefore = new Date(now - (CUSTOMER_WINDOW_MS - URGENT_WINDOW_LEFT_MS)).toISOString();

    const [
      unread,
      openChats,
      freeChats,
      myChats,
      awaitingExact,
      urgentExact,
      templateExact,
      botExact,
    ] = await Promise.all([
      countInboxUnread(tenantId),
      openCount(),
      openCount().or("assigned_to.is.null,assigned_to.eq."),
      actorUserId
        ? openCount().eq("assigned_to", actorUserId)
        : Promise.resolve({ count: 0, error: null as null }),
      awaitingCount(),
      awaitingCount().gt("last_message_at", windowClosedAt).lt("last_message_at", urgentBefore),
      awaitingCount().or(`last_message_at.is.null,last_message_at.lte."${windowClosedAt}"`),
      openCount()
        .neq("bot_mode", "human")
        .or("bot_mode.eq.paused,bot_handoff_started_at.not.is.null"),
    ]);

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
  } catch {
    return empty;
  }
}