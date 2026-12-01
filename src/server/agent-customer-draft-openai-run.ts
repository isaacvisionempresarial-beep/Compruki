import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";
import type { CustomerMessageDraft } from "@/server/agent-customer-draft-types";
import { parseOpenAICustomerDraft } from "@/server/agent-customer-draft-openai-parse";
import { CUSTOMER_DRAFT_SYSTEM } from "@/server/agent-customer-draft-openai-system";

export async function runCustomerMessageDraftOpenAI(order: StoreOrder, template: CustomerMessageDraft): Promise<CustomerMessageDraft> {
  const { chatJsonCompletion } = await import("@/server/openai-client"), firstName = order.customerName.trim().split(/\s+/)[0] ?? "";
  const completion = await chatJsonCompletion({
    system: CUSTOMER_DRAFT_SYSTEM, user: JSON.stringify({
      firstName: firstName.length >= 2 ? firstName : null, number: order.number, status: order.status, statusLabel: STATUS_LABEL[order.status], collected: order.collected,
      totalLabel: formatCop(order.total), city: order.city, template: template.text, hasCustomerReason: Boolean(order.customerReason?.trim()),
    }), maxTokens: 280,
  });
  const message = completion.ok ? parseOpenAICustomerDraft(completion.text) : null;
  if (!completion.ok || !message) return template;
  return { orderNumber: order.number, text: message, via: "openai", costEstimateCop: completion.costEstimateCop };
}
