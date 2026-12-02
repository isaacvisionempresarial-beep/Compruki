import type { StoreOrder } from "@/lib/store-order";
import type { CustomerMessageDraft } from "@/server/agent-customer-draft-types";
import { parseOpenAICustomerDraft } from "@/server/agent-customer-draft-openai-parse";
import { customerDraftUserPayload } from "@/server/agent-customer-draft-openai-payload";
import { CUSTOMER_DRAFT_SYSTEM } from "@/server/agent-customer-draft-openai-system";

export async function runCustomerMessageDraftOpenAI(order: StoreOrder, template: CustomerMessageDraft): Promise<CustomerMessageDraft> {
  const { chatJsonCompletion } = await import("@/server/openai-client");
  const completion = await chatJsonCompletion({ system: CUSTOMER_DRAFT_SYSTEM, user: customerDraftUserPayload(order, template), maxTokens: 280 });
  const message = completion.ok ? parseOpenAICustomerDraft(completion.text) : null;
  if (!completion.ok || !message) return template;
  return { orderNumber: order.number, text: message, via: "openai", costEstimateCop: completion.costEstimateCop };
}
