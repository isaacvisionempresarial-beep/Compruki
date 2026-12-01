import { createAdminSupabase } from "@/lib/supabase/admin";
import { listInboxMessages } from "@/server/whatsapp-inbox";
import { readWhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { BOT_ACTOR } from "@/server/whatsapp-bot-core";
import { sendBotReengage } from "@/server/whatsapp-bot-reengage-send";

/** Retoma chats con ventana por cerrar sin humano (texto libre si aún cabe). */
export async function reengageWhatsAppBotWindows(tenantId: string, limit = 12) {
  const settings = await readWhatsAppBotSettings(tenantId);
  if (!settings.enabled || !settings.reengageEnabled || !settings.tableReady) {
    return { scanned: 0, sent: 0 };
  }
  const supabase = createAdminSupabase();
  const now = Date.now();
  const windowMs = 24 * 60 * 60 * 1000;
  const urgentMs = settings.reengageHoursBeforeClose * 60 * 60 * 1000;
  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .select("id, phone, contact_name, last_message_at, last_direction, bot_mode, human_took_over_at")
    .eq("tenant_id", tenantId)
    .eq("last_direction", "inbound")
    .neq("status", "closed")
    .order("last_message_at", { ascending: true })
    .limit(80);
  if (error || !data) return { scanned: 0, sent: 0 };

  let sent = 0;
  let scanned = 0;
  for (const row of data) {
    if (sent >= limit) break;
    scanned += 1;
    if (row.human_took_over_at || row.bot_mode === "human") continue;
    const at = new Date(String(row.last_message_at ?? "")).getTime();
    if (!Number.isFinite(at)) continue;
    const left = at + windowMs - now;
    if (left <= 0 || left > urgentMs) continue;

    const conversationId = String(row.id);
    const messages = await listInboxMessages(tenantId, conversationId, 20).catch(() => []);
    const lastOutbound = [...messages].reverse().find((m) => m.direction === "outbound");
    if (lastOutbound && lastOutbound.createdBy !== BOT_ACTOR) continue;
    if (
      lastOutbound?.createdBy === BOT_ACTOR &&
      Date.now() - new Date(lastOutbound.createdAt).getTime() < 60 * 60 * 1000
    ) {
      continue;
    }

    const hoursLeft = Math.max(1, Math.round(left / 3_600_000));
    if (await sendBotReengage(tenantId, conversationId, hoursLeft, String(row.contact_name || "cliente"))) {
      sent += 1;
    }
  }
  return { scanned, sent };
}
