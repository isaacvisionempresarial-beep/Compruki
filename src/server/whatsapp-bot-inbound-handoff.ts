import { sendInboxText } from "@/server/whatsapp-inbox";
import { BOT_ACTOR } from "@/server/whatsapp-bot-core";
import { escalateToCrm } from "@/server/whatsapp-bot-handoffs";
import { buildReply } from "@/server/whatsapp-bot-replies";
import { patchConversationBot } from "@/server/whatsapp-bot-state";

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
    await escalateToCrm(input.tenantId, input.state.phone, input.state.contactName, input.body);
    await patchConversationBot(input.tenantId, input.conversationId, {
      bot_mode: "paused",
      bot_escalated_at: new Date().toISOString(),
    });
    try {
      await sendInboxText({
        tenantId: input.tenantId,
        conversationId: input.conversationId,
        body: "Dejé tu caso en seguimiento CRM para que un asesor te contacte pronto. Gracias por tu paciencia.",
        actorName: BOT_ACTOR,
      });
    } catch {
      /* ventana cerrada */
    }
    return { handled: true, reason: "escalado-crm" };
  }
  if (elapsedMin < input.settings.handoffRetryMinutes) {
    const built = await buildReply({
      tenantId: input.tenantId,
      phone: input.state.phone,
      contactName: input.state.contactName,
      body: input.body,
    });
    if (built.reply && !built.handoff) {
      try {
        await sendInboxText({
          tenantId: input.tenantId,
          conversationId: input.conversationId,
          body: built.reply.slice(0, 4000),
          actorName: BOT_ACTOR,
        });
        await patchConversationBot(input.tenantId, input.conversationId, {
          bot_last_intent: built.intent,
        });
        return { handled: true, reason: "reintento-ok" };
      } catch {
        return { handled: false, reason: "envio-fallo" };
      }
    }
    try {
      await sendInboxText({
        tenantId: input.tenantId,
        conversationId: input.conversationId,
        body: "Sigo intentando ayudarte con lo que está en la ficha y las FAQ. Un asesor tomará el chat si hace falta.",
        actorName: BOT_ACTOR,
      });
    } catch {
      /* ignore */
    }
    return { handled: true, reason: "handoff-espera" };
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