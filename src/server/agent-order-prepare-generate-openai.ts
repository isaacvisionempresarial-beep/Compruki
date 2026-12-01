import type { StoreOrder } from "@/lib/store-order";
import { rememberOrderPrepare } from "@/server/agent-order-prepare-cache";
import { parseOpenAIOrderPrepare } from "@/server/agent-order-prepare-parse";
import type { OrderPreparePack } from "@/server/agent-order-prepare-types";
import {
  ORDER_PREPARE_SYSTEM,
  orderPrepareUserPayload,
} from "@/server/agent-order-prepare-generate-openai-prompt";

export async function generateOrderPrepareViaOpenAI(
  order: StoreOrder,
  template: OrderPreparePack,
): Promise<OrderPreparePack> {
  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const completion = await chatJsonCompletion({
      system: ORDER_PREPARE_SYSTEM,
      user: JSON.stringify(orderPrepareUserPayload(order, template)),
      maxTokens: 550,
    });

    if (!completion.ok) {
      rememberOrderPrepare(template);
      return template;
    }

    const parsed = parseOpenAIOrderPrepare(completion.text);
    if (!parsed) {
      rememberOrderPrepare(template);
      return template;
    }

    const pack: OrderPreparePack = {
      orderNumber: order.number,
      ready: (parsed.blockers.length === 0 ? template.blockers : parsed.blockers).length === 0,
      blockers: parsed.blockers.length > 0 ? parsed.blockers : template.blockers,
      checklist: parsed.checklist,
      handoffText: template.handoffText,
      via: "openai",
      costEstimateCop: completion.costEstimateCop,
    };
    rememberOrderPrepare(pack);
    return pack;
  } catch {
    rememberOrderPrepare(template);
    return template;
  }
}
