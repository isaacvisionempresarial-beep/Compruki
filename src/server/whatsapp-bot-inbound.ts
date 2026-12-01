import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { sendInboxText } from "@/server/whatsapp-inbox";
import { metaWaConfigured } from "@/server/whatsapp/env";
import { readWhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { AGENT_ID, BOT_ACTOR } from "@/server/whatsapp-bot-core";
import { buildReply } from "@/server/whatsapp-bot-replies";
import {
  countBotSendsToday,
  patchConversationBot,
  readConversationBotState,
} from "@/server/whatsapp-bot-state";
import { handleWhatsAppBotHandoffInProgress } from "@/server/whatsapp-bot-inbound-handoff";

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

  if (state.botHandoffStartedAt) {
    return handleWhatsAppBotHandoffInProgress({
      tenantId: input.tenantId,
      conversationId: input.conversationId,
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