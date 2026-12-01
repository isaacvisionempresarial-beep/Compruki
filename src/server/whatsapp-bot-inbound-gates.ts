import { metaWaConfigured } from "@/server/whatsapp/env";
import { readWhatsAppBotSettings, type WhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import type { readConversationBotState } from "@/server/whatsapp-bot-state";
import { gateConversationState } from "@/server/whatsapp-bot-inbound-gates-state";

type ConversationBotState = NonNullable<Awaited<ReturnType<typeof readConversationBotState>>>;
export type BotInboundGateOk = { ok: true; conversationId: string; settings: WhatsAppBotSettings; state: ConversationBotState };
export type BotInboundGateFail = { ok: false; reason: string };

export async function gateWhatsAppBotInbound(input: { tenantId: string; conversationId: string | null; body: string }): Promise<BotInboundGateOk | BotInboundGateFail> {
  if (!input.conversationId || !input.body.trim()) return { ok: false, reason: "sin-conversacion" };
  if (!metaWaConfigured()) return { ok: false, reason: "meta-off" };
  const settings = await readWhatsAppBotSettings(input.tenantId);
  if (!settings.tableReady) return { ok: false, reason: "falta-024" };
  if (!settings.enabled) return { ok: false, reason: "bot-off" };
  const rest = await gateConversationState(input.tenantId, input.conversationId, settings);
  return rest.ok ? { ok: true, conversationId: input.conversationId, settings, state: rest.state } : rest;
}
