import { listInboxMessages, sendInboxText } from "@/server/whatsapp-inbox";
import { BOT_ACTOR } from "@/server/whatsapp-bot-core";
import { patchConversationBot } from "@/server/whatsapp-bot-state";
import { escalateToCrm } from "@/server/whatsapp-bot-handoffs-escalate";

export async function escalateTimedHandoffRow(
  tenantId: string,
  row: {
    id: unknown;
    phone?: unknown;
    contact_name?: unknown;
    bot_mode?: unknown;
    human_took_over_at?: unknown;
  },
) {
  if (row.human_took_over_at || row.bot_mode === "human") return false;
  const conversationId = String(row.id);
  const phone = String(row.phone ?? "");
  const contactName = String(row.contact_name ?? "");
  const messages = await listInboxMessages(tenantId, conversationId, 12).catch(() => []);
  const lastInbound = [...messages].reverse().find((m) => m.direction === "inbound");
  const lastBody = lastInbound?.body?.trim() || "Sin mensaje reciente";
  await escalateToCrm(tenantId, phone, contactName, lastBody);
  await patchConversationBot(tenantId, conversationId, {
    bot_mode: "paused",
    bot_escalated_at: new Date().toISOString(),
  });
  try {
    await sendInboxText({
      tenantId,
      conversationId,
      body: "Dejé tu caso en seguimiento CRM para que un asesor te contacte pronto. Gracias por tu paciencia.",
      actorName: BOT_ACTOR,
    });
  } catch {
    /* ventana cerrada */
  }
  return true;
}
