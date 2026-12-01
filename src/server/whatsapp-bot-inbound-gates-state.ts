import { evaluateAgentPolicy } from "@/server/agent-policy";
import type { WhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { AGENT_ID } from "@/server/whatsapp-bot-core";
import { countBotSendsToday, readConversationBotState } from "@/server/whatsapp-bot-state";

type ConversationBotState = NonNullable<Awaited<ReturnType<typeof readConversationBotState>>>;

/** Política, estado del chat y tope diario; `ok: true` devuelve el estado leído. */
export async function gateConversationState(tenantId: string, conversationId: string, settings: WhatsAppBotSettings): Promise<{ ok: true; state: ConversationBotState } | { ok: false; reason: string }> {
  const policy = await evaluateAgentPolicy(AGENT_ID).catch(() => ({ ok: true, reason: "" }));
  if (!policy.ok) return { ok: false, reason: "policy" };
  const state = await readConversationBotState(tenantId, conversationId);
  if (!state) return { ok: false, reason: "sin-estado" };
  if (state.botMode === "human" || state.humanTookOverAt) return { ok: false, reason: "humano" };
  if (state.botMode === "paused" || state.botEscalatedAt) return { ok: false, reason: "escalado" };
  if ((await countBotSendsToday(tenantId)) >= settings.dailySendCap) return { ok: false, reason: "cap-diario" };
  return { ok: true, state };
}
