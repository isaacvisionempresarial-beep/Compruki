import { listOrders } from "@/server/order-store";
import type { FollowupPriority } from "@/server/agent-followup-priority-types";
import { rememberFollowupPriority } from "@/server/agent-followup-priority-cache";
import { buildFollowupPriorityTemplate } from "@/server/agent-followup-priority-template";
import { generateFollowupPriorityOpenAI } from "@/server/agent-followup-priority-run-openai";

/**
 * AG-07 · priorizar seguimientos (solo sugerencias).
 * No crea tareas ni envía mensajes.
 */
export async function generateFollowupPriority(): Promise<FollowupPriority> {
  const orders = await listOrders();
  const template = buildFollowupPriorityTemplate(orders);

  const { openAIKeyConfigured } = await import("@/server/openai-client");
  if (!openAIKeyConfigured()) {
    rememberFollowupPriority(template);
    return template;
  }

  return generateFollowupPriorityOpenAI(orders, template);
}
