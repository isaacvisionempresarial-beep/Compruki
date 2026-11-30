import { processTimedBotHandoffs } from "@/server/whatsapp-bot-handoffs";
import { reengageWhatsAppBotWindows } from "@/server/whatsapp-bot-reengage";

/** Retoma + handoffs vencidos (cron o botón del panel). */
export async function runWhatsAppBotMaintenance(
  tenantId: string,
  opts?: { reengageLimit?: number; handoffLimit?: number },
) {
  const [reengage, handoffs] = await Promise.all([
    reengageWhatsAppBotWindows(tenantId, opts?.reengageLimit ?? 12),
    processTimedBotHandoffs(tenantId, opts?.handoffLimit ?? 20),
  ]);
  return { reengage, handoffs };
}