import { rememberOrderReading } from "@/server/agent-order-reading-cache";
import { parseOpenAIOrderReading } from "@/server/agent-order-reading-parse";
import type { OrderReading } from "@/server/agent-order-reading-types";
import type { StoreOrder } from "@/lib/store-order";
import { ORDER_READING_SYSTEM, orderReadingUserPayload } from "@/server/agent-order-reading-generate-openai-prompt";

export async function tryOpenAIOrderReading(order: StoreOrder, cifras: OrderReading): Promise<OrderReading> {
  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const completion = await chatJsonCompletion({
      system: ORDER_READING_SYSTEM,
      user: JSON.stringify(orderReadingUserPayload(order)),
      maxTokens: 380,
    });

    const bullets = completion.ok ? parseOpenAIOrderReading(completion.text) : null;
    const reading: OrderReading = completion.ok && bullets
      ? { orderNumber: order.number, bullets, via: "openai", costEstimateCop: completion.costEstimateCop }
      : cifras;
    rememberOrderReading(reading);
    return reading;
  } catch {
    rememberOrderReading(cifras);
    return cifras;
  }
}
