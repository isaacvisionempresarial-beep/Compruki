import { evaluateAgentPolicy } from "@/server/agent-policy";
import { metaWaConfigured } from "@/server/whatsapp/env";
import { readWhatsAppBotSettings, type WhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { AGENT_ID } from "@/server/whatsapp-bot-core";
import {
  countBotSendsToday,
  readConversationBotState,
} from "@/server/whatsapp-bot-state";

type ConversationBotState = NonNullable<Awaited<ReturnType<typeof readConversationBotState>>>;

export type BotInboundGateOk = {
  ok: true;
  conversationId: string;
  settings: WhatsAppBotSettings;
  state: ConversationBotState;
};

export type BotInboundGateFail = {
  ok: false;
  reason: string;
};

export async function gateWhatsAppBotInbound(input: {
  tenantId: string;
  conversationId: string | null;
  body: string;
}): Promise<BotInboundGateOk | BotInboundGateFail> {
  if (!input.conversationId || !input.body.trim()) {
    return { ok: false, reason: "sin-conversacion" };
  }
  if (!metaWaConfigured()) return { ok: false, reason: "meta-off" };

  const settings = await readWhatsAppBotSettings(input.tenantId);
  if (!settings.tableReady) return { ok: false, reason: "falta-024" };
  if (!settings.enabled) return { ok: false, reason: "bot-off" };

  const policy = await evaluateAgentPolicy(AGENT_ID).catch(() => ({ ok: true, reason: "" }));
  if (!policy.ok) return { ok: false, reason: "policy" };

  const state = await readConversationBotState(input.tenantId, input.conversationId);
  if (!state) return { ok: false, reason: "sin-estado" };
  if (state.botMode === "human" || state.humanTookOverAt) {
    return { ok: false, reason: "humano" };
  }
  if (state.botMode === "paused" || state.botEscalatedAt) {
    return { ok: false, reason: "escalado" };
  }

  const sentToday = await countBotSendsToday(input.tenantId);
  if (sentToday >= settings.dailySendCap) {
    return { ok: false, reason: "cap-diario" };
  }

  return { ok: true, conversationId: input.conversationId, settings, state };
}
