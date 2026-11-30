import { createAdminSupabase } from "@/lib/supabase/admin";
import { CUSTOMER_WINDOW_MS } from "@/server/whatsapp-inbox-core";

const URGENT_WINDOW_LEFT_MS = 2 * 60 * 60 * 1000;

export async function countInboxUnread(tenantId: string): Promise<number> {
  try {
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("whatsapp_conversations")
      .select("unread_count")
      .eq("tenant_id", tenantId)
      .gt("unread_count", 0)
      .limit(500);
    if (error || !data) return 0;
    return data.reduce((sum, row) => sum + Number(row.unread_count || 0), 0);
  } catch {
    return 0;
  }
}

/** Badge del menú: lo mayor entre no leídos y chats por responder. */
export async function countInboxNavAttention(tenantId: string): Promise<number> {
  try {
    const supabase = createAdminSupabase();
    const [unreadRows, awaitingRows] = await Promise.all([
      supabase
        .from("whatsapp_conversations")
        .select("unread_count")
        .eq("tenant_id", tenantId)
        .gt("unread_count", 0)
        .limit(500),
      supabase
        .from("whatsapp_conversations")
        .select("id", { count: "exact", head: true })
        .eq("tenant_id", tenantId)
        .eq("last_direction", "inbound")
        .neq("status", "closed"),
    ]);
    if (unreadRows.error && awaitingRows.error) return 0;
    const unread = (unreadRows.data ?? []).reduce(
      (sum, row) => sum + Number(row.unread_count || 0),
      0,
    );
    const awaiting = awaitingRows.count ?? 0;
    return Math.max(unread, awaiting);
  } catch {
    return 0;
  }
}

export type InboxOpsPressure = {
  unread: number;
  openChats: number;
  freeChats: number;
  myChats: number;
  awaitingReply: number;
  urgentWindow: number;
  needsTemplate: number;
  /** Handoff bot en curso o escalado a CRM (sin humano). */
  botQueue: number;
};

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

/** Chats con al menos 1 no leído (badge de filtro, no suma de mensajes). */
export async function countInboxUnreadConversations(tenantId: string): Promise<number> {
  try {
    const supabase = createAdminSupabase();
    const { count, error } = await supabase
      .from("whatsapp_conversations")
      .select("id", { count: "exact", head: true })
      .eq("tenant_id", tenantId)
      .gt("unread_count", 0);
    if (error || typeof count !== "number") return 0;
    return count;
  } catch {
    return 0;
  }
}

export type InboxPressureFilter =
  | "mine"
  | "unassigned"
  | "unread"
  | "awaiting"
  | "urgent"
  | "template"
  | "bot";