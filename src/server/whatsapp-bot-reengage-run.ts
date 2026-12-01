import { recentOutboundBlocksReengage } from "@/server/whatsapp-bot-reengage-run-recent";
import { sendBotReengage } from "@/server/whatsapp-bot-reengage-send";

type ConvRow = {
  id: unknown;
  contact_name?: unknown;
  last_message_at?: unknown;
  bot_mode?: unknown;
  human_took_over_at?: unknown;
};

export async function runReengageScan(
  tenantId: string,
  rows: ConvRow[],
  limit: number,
  urgentMs: number,
  windowMs: number,
  now: number,
): Promise<{ scanned: number; sent: number }> {
  let sent = 0;
  let scanned = 0;
  for (const row of rows) {
    if (sent >= limit) break;
    scanned += 1;
    if (row.human_took_over_at || row.bot_mode === "human") continue;
    const at = new Date(String(row.last_message_at ?? "")).getTime();
    if (!Number.isFinite(at)) continue;
    const left = at + windowMs - now;
    if (left <= 0 || left > urgentMs) continue;

    const conversationId = String(row.id);
    if (await recentOutboundBlocksReengage(tenantId, conversationId)) continue;

    const hoursLeft = Math.max(1, Math.round(left / 3_600_000));
    if (await sendBotReengage(tenantId, conversationId, hoursLeft, String(row.contact_name || "cliente"))) {
      sent += 1;
    }
  }
  return { scanned, sent };
}
