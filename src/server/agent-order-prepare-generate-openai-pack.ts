import type { StoreOrder } from "@/lib/store-order";
import type { OrderPreparePack } from "@/server/agent-order-prepare-types";
import { parseOpenAIOrderPrepare } from "@/server/agent-order-prepare-parse";
import { ORDER_PREPARE_SYSTEM, orderPrepareUserPayload } from "@/server/agent-order-prepare-generate-openai-prompt";

/** Pide el pack a OpenAI; null si no hay respuesta usable. */
export async function requestOrderPreparePack(order: StoreOrder, template: OrderPreparePack): Promise<OrderPreparePack | null> {
  const { chatJsonCompletion } = await import("@/server/openai-client");
  const completion = await chatJsonCompletion({ system: ORDER_PREPARE_SYSTEM, user: JSON.stringify(orderPrepareUserPayload(order, template)), maxTokens: 550 });
  const parsed = completion.ok ? parseOpenAIOrderPrepare(completion.text) : null;
  if (!completion.ok || !parsed) return null;
  const blockers = parsed.blockers.length > 0 ? parsed.blockers : template.blockers;
  return { orderNumber: order.number, ready: blockers.length === 0, blockers, checklist: parsed.checklist, handoffText: template.handoffText, via: "openai", costEstimateCop: completion.costEstimateCop };
}
