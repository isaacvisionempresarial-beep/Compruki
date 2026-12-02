import { findOrderByNumber } from "@/server/agent-order-lookup";
import type { CustomerMessageDraft } from "@/server/agent-customer-draft-types";
import { rememberCustomerDraft } from "@/server/agent-customer-draft-cache";
import { buildCustomerMessageTemplate, generateCustomerMessageDraftWithOpenAI } from "@/server/agent-customer-draft-openai";
export type { CustomerDraftSource, CustomerMessageDraft } from "@/server/agent-customer-draft-types";
export { buildCustomerMessageTemplate, parseOpenAICustomerDraft } from "@/server/agent-customer-draft-openai";
export { clearCustomerDraftCache, getCustomerDraftPreview, rememberCustomerDraft } from "@/server/agent-customer-draft-cache";
/** AG-07 lite · borrador de mensaje al cliente. No envía WhatsApp ni cambia el pedido. */
export async function generateCustomerMessageDraft(orderNumber: string): Promise<CustomerMessageDraft | null> {
  const order = await findOrderByNumber(orderNumber);
  if (!order) return null;
  const template = buildCustomerMessageTemplate(order); const draft = await generateCustomerMessageDraftWithOpenAI(order, template); rememberCustomerDraft(draft); return draft;
}
