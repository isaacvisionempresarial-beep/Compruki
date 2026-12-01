import { listOrders } from "@/server/order-store";
import type { CustomerMessageDraft } from "@/server/agent-customer-draft-types";
import {
  buildCustomerMessageTemplate,
  generateCustomerMessageDraftWithOpenAI,
} from "@/server/agent-customer-draft-openai";

export type { CustomerDraftSource, CustomerMessageDraft } from "@/server/agent-customer-draft-types";
export {
  buildCustomerMessageTemplate,
  parseOpenAICustomerDraft,
} from "@/server/agent-customer-draft-openai";

const draftCache = new Map<string, CustomerMessageDraft>();

export function rememberCustomerDraft(draft: CustomerMessageDraft) {
  draftCache.set(draft.orderNumber.toUpperCase(), draft);
}

export function getCustomerDraftPreview(orderNumber: string): CustomerMessageDraft | null {
  return draftCache.get(orderNumber.trim().toUpperCase()) ?? null;
}

/** Solo tests. */
export function clearCustomerDraftCache() {
  draftCache.clear();
}

/**
 * AG-07 lite · borrador de mensaje al cliente.
 * No envía WhatsApp ni cambia el pedido.
 */
export async function generateCustomerMessageDraft(orderNumber: string): Promise<CustomerMessageDraft | null> {
  const needle = orderNumber.trim();
  if (!needle) return null;
  const order = (await listOrders()).find((item) => item.number === needle || item.number === decodeURIComponent(needle));
  if (!order) return null;

  const template = buildCustomerMessageTemplate(order);
  const draft = await generateCustomerMessageDraftWithOpenAI(order, template);
  rememberCustomerDraft(draft);
  return draft;
}