import { recordAgentRun } from "@/server/agent-runs";
import { sendInboxText } from "@/server/whatsapp-inbox";
import { AGENT_ID, BOT_ACTOR } from "@/server/whatsapp-bot-core";
import { buildReply } from "@/server/whatsapp-bot-replies";
import { patchConversationBot } from "@/server/whatsapp-bot-state";
import { handleWhatsAppBotHandoffInProgress } from "@/server/whatsapp-bot-inbound-handoff";
import { gateWhatsAppBotInbound } from "@/server/whatsapp-bot-inbound-gates";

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

  const built = await buildReply(input);
  await patchConversationBot(input.tenantId, conversationId, {
    bot_last_intent: built.intent,
  });

  if (built.handoff) {
    await patchConversationBot(input.tenantId, conversationId, {
      bot_handoff_started_at: new Date().toISOString(),
    });
  }

  if (!built.reply) return { handled: false, reason: "sin-respuesta" };

  try {
    await sendInboxText({
      tenantId: input.tenantId,
      conversationId,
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
