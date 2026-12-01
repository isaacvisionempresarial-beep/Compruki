import { sendInboxText } from "@/server/whatsapp-inbox";
import { BOT_ACTOR } from "@/server/whatsapp-bot-core";
import { escalateWhatsAppBotHandoff } from "@/server/whatsapp-bot-inbound-handoff-escalate";
import { retryWhatsAppBotHandoff } from "@/server/whatsapp-bot-inbound-handoff-retry";

type BotSettings = {
  handoffEscalateMinutes: number;
  handoffRetryMinutes: number;
};

type BotConversationState = {
  phone: string;
  contactName: string;
  botHandoffStartedAt: string | null;
};

/** Handoff en curso: reintentos hasta escalate a CRM. */
export async function handleWhatsAppBotHandoffInProgress(input: {
  tenantId: string;
  conversationId: string;
  body: string;
  state: BotConversationState;
  settings: BotSettings;
}): Promise<{ handled: boolean; reason: string }> {
  const started = new Date(input.state.botHandoffStartedAt!).getTime();
  const elapsedMin = (Date.now() - started) / 60_000;
  if (elapsedMin >= input.settings.handoffEscalateMinutes) {
    return escalateWhatsAppBotHandoff({
      tenantId: input.tenantId,
      conversationId: input.conversationId,
      phone: input.state.phone,
      contactName: input.state.contactName,
      body: input.body,
    });
  }
  if (elapsedMin < input.settings.handoffRetryMinutes) {
    return retryWhatsAppBotHandoff({
      tenantId: input.tenantId,
      conversationId: input.conversationId,
      phone: input.state.phone,
      contactName: input.state.contactName,
      body: input.body,
    });
  }
  try {
    await sendInboxText({
      tenantId: input.tenantId,
      conversationId: input.conversationId,
      body: "Un asesor te atenderá en breve. Si puedes, deja el número de pedido o el producto en una frase.",
      actorName: BOT_ACTOR,
    });
  } catch {
    /* ignore */
  }
  return { handled: true, reason: "handoff-en-espera" };
}
