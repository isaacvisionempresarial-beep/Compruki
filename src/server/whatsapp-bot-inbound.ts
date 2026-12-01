import { handleWhatsAppBotHandoffInProgress } from "@/server/whatsapp-bot-inbound-handoff";
import { gateWhatsAppBotInbound } from "@/server/whatsapp-bot-inbound-gates";
import { replyWhatsAppBotInbound } from "@/server/whatsapp-bot-inbound-reply";

/** Procesa un mensaje entrante: auto-respuesta + handoff temporizado. */
export async function handleWhatsAppBotInbound(input: {
  tenantId: string;
  conversationId: string | null;
  phone: string;
  contactName: string;
  body: string;
}): Promise<{ handled: boolean; reason: string }> {
  const gated = await gateWhatsAppBotInbound(input);
  if (!gated.ok) return { handled: false, reason: gated.reason };

  const { conversationId, settings, state } = gated;

  if (state.botHandoffStartedAt) {
    return handleWhatsAppBotHandoffInProgress({
      tenantId: input.tenantId,
      conversationId,
      body: input.body,
      state: {
        phone: state.phone,
        contactName: state.contactName,
        botHandoffStartedAt: state.botHandoffStartedAt,
      },
      settings: {
        handoffEscalateMinutes: settings.handoffEscalateMinutes,
        handoffRetryMinutes: settings.handoffRetryMinutes,
      },
    });
  }

  return replyWhatsAppBotInbound({
    tenantId: input.tenantId,
    conversationId,
    phone: input.phone,
    contactName: input.contactName,
    body: input.body,
  });
}
