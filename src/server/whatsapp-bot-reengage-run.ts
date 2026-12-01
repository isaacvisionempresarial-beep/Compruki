import { recentOutboundBlocksReengage } from "@/server/whatsapp-bot-reengage-run-recent";
import { sendBotReengage } from "@/server/whatsapp-bot-reengage-send";
import { reengageHoursLeft, type ConvRow } from "@/server/whatsapp-bot-reengage-run-window";

export async function runReengageScan(tenantId: string, rows: ConvRow[], limit: number, urgentMs: number, windowMs: number, now: number): Promise<{ scanned: number; sent: number }> {
  let sent = 0, scanned = 0;
  for (const row of rows) {
    if (sent >= limit) break;
    scanned += 1;
    const hoursLeft = reengageHoursLeft(row, urgentMs, windowMs, now), conversationId = String(row.id);
    if (hoursLeft === null || (await recentOutboundBlocksReengage(tenantId, conversationId))) continue;
    if (await sendBotReengage(tenantId, conversationId, hoursLeft, String(row.contact_name || "cliente"))) sent += 1;
  }
  return { scanned, sent };
}
