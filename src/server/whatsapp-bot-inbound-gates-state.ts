import { evaluateAgentPolicy } from "@/server/agent-policy";
import type { WhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { AGENT_ID } from "@/server/whatsapp-bot-core";
import { readConversationBotState } from "@/server/whatsapp-bot-state";
import { botStateBlockReason, type ConversationBotState } from "@/server/whatsapp-bot-inbound-gates-block";
/** Política, estado del chat y tope diario; `ok: true` devuelve el estado leído. */
export async function gateConversationState(tenantId: string, conversationId: string, settings: WhatsAppBotSettings): Promise<{ ok: true; state: ConversationBotState } | { ok: false; reason: string }> {
  const policy = await evaluateAgentPolicy(AGENT_ID).catch(() => ({ ok: true, reason: "" }));
  if (!policy.ok) return { ok: false, reason: "policy" };
  const state = await readConversationBotState(tenantId, conversationId);
  if (!state) return { ok: false, reason: "sin-estado" };
  const blocked = await botStateBlockReason(tenantId, state, settings);
  return blocked ? { ok: false, reason: blocked } : { ok: true, state };
}
