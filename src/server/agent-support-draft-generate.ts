import { listOrders } from "@/server/order-store";
import { rememberSupportDraft } from "@/server/agent-support-draft-cache";
import { buildSupportDraftTemplate } from "@/server/agent-support-draft-template";
import { tryOpenAISupportDraft } from "@/server/agent-support-draft-generate-openai";
import type { SupportResolutionDraft } from "@/server/agent-support-draft-types";

/**
 * AG-09 lite · borrador de resolución / aviso.
 * No resuelve la incidencia ni cambia el pedido.
 */
export async function generateSupportDraft(orderNumber: string): Promise<SupportResolutionDraft | null> {
  const needle = orderNumber.trim();
  if (!needle) return null;
  const order = (await listOrders()).find((item) => item.number === needle || item.number === decodeURIComponent(needle));
  if (!order) return null;

  const template = buildSupportDraftTemplate(order);
  const { openAIKeyConfigured } = await import("@/server/openai-client");
  if (!openAIKeyConfigured()) {
    rememberSupportDraft(template);
    return template;
  }

  return tryOpenAISupportDraft(order, template);
}
