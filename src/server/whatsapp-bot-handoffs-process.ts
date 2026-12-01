import { readWhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { escalateTimedHandoffRow } from "@/server/whatsapp-bot-handoffs-process-one";
import { listDueHandoffRows } from "@/server/whatsapp-bot-handoffs-process-query";

/** Escala a CRM los handoffs que ya cumplieron el tiempo, sin esperar otro mensaje del cliente. */
export async function processTimedBotHandoffs(tenantId: string, limit = 20) {
  const settings = await readWhatsAppBotSettings(tenantId);
  if (!settings.enabled || !settings.tableReady) return { scanned: 0, escalated: 0 };
  const data = await listDueHandoffRows(tenantId, settings.handoffEscalateMinutes, limit);
  if (!data) return { scanned: 0, escalated: 0 };
  let scanned = 0, escalated = 0;
  for (const row of data) {
    if (escalated >= limit) break;
    scanned += 1;
    if (await escalateTimedHandoffRow(tenantId, row)) escalated += 1;
  }
  return { scanned, escalated };
}
