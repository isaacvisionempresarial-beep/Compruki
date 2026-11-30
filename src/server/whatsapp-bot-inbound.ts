import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { sendInboxText } from "@/server/whatsapp-inbox";
import { metaWaConfigured } from "@/server/whatsapp/env";
import { readWhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { AGENT_ID, BOT_ACTOR } from "@/server/whatsapp-bot-core";
import { escalateToCrm } from "@/server/whatsapp-bot-handoffs";
import { buildReply } from "@/server/whatsapp-bot-replies";
import {
  countBotSendsToday,
  patchConversationBot,
  readConversationBotState,
} from "@/server/whatsapp-bot-state";

/** Procesa un mensaje entrante: auto-respuesta + handoff temporizado. */
export async function handleWhatsAppBotInbound(input: {
  tenantId: string;
  conversationId: string | null;
  phone: string;
  contactName: string;
  body: string;
}): Promise<{ handled: boolean; reason: string }> {
  if (!input.conversationId || !input.body.trim()) {
    return { handled: false, reason: "sin-conversacion" };
  }
  if (!metaWaConfigured()) return { handled: false, reason: "meta-off" };

  const settings = await readWhatsAppBotSettings(input.tenantId);
  if (!settings.tableReady) return { handled: false, reason: "falta-024" };
  if (!settings.enabled) return { handled: false, reason: "bot-off" };

  const policy = await evaluateAgentPolicy(AGENT_ID).catch(() => ({ ok: true, reason: "" }));
  if (!policy.ok) return { handled: false, reason: "policy" };

  const state = await readConversationBotState(input.tenantId, input.conversationId);
  if (!state) return { handled: false, reason: "sin-estado" };
  if (state.botMode === "human" || state.humanTookOverAt) {
    return { handled: false, reason: "humano" };
  }
  if (state.botMode === "paused" || state.botEscalatedAt) {
    return { handled: false, reason: "escalado" };
  }

  const sentToday = await countBotSendsToday(input.tenantId);
  if (sentToday >= settings.dailySendCap) {
    return { handled: false, reason: "cap-diario" };
  }

  // Handoff en curso: seguir intentando (C) hasta escalate (B).
  if (state.botHandoffStartedAt) {
    const started = new Date(state.botHandoffStartedAt).getTime();
    const elapsedMin = (Date.now() - started) / 60_000;
    if (elapsedMin >= settings.handoffEscalateMinutes) {
      await escalateToCrm(input.tenantId, state.phone, state.contactName, input.body);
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
    if (elapsedMin < settings.handoffRetryMinutes) {
      const built = await buildReply(input);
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
      // Sigue en handoff: mensaje breve de espera.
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
    // Zona entre retry y escalate: no reiniciar el timer ni re-clasificar.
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

  const built = await buildReply(input);
  await patchConversationBot(input.tenantId, input.conversationId, {
    bot_last_intent: built.intent,
  });

  if (built.handoff) {
    await patchConversationBot(input.tenantId, input.conversationId, {
      bot_handoff_started_at: new Date().toISOString(),
    });
  }

  if (!built.reply) return { handled: false, reason: "sin-respuesta" };

  try {
    await sendInboxText({
      tenantId: input.tenantId,
      conversationId: input.conversationId,
      body: built.reply.slice(0, 4000),
      actorName: BOT_ACTOR,
    });
    await recordAgentRun({
      agentId: AGENT_ID,
      status: "succeeded",
      summary: `Bot WA · ${built.intent}${built.handoff ? " · handoff" : ""} · ${input.phone}`,
      createdBy: null,
      actorName: BOT_ACTOR,
    }).catch(() => undefined);
    return { handled: true, reason: built.handoff ? "handoff-inicio" : "ok" };
  } catch (error) {
    return {
      handled: false,
      reason: error instanceof Error ? error.message.slice(0, 80) : "envio-fallo",
    };
  }
}