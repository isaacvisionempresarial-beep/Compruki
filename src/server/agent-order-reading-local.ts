import type { StoreOrder } from "@/lib/store-order";
import type { OrderReading } from "@/server/agent-order-reading-types";
import { orderReadingBullets } from "@/server/agent-order-reading-local-bullets";
export const scrubOrderReadingText = (text: string) => text.replace(/\bDropi\b/gi, "").replace(/\bOpenAI\b/gi, "").replace(/\s+/g, " ").trim();
export { orderReadingLineSummary } from "@/server/agent-order-reading-local-lines";
/** Lectura determinista del pedido. Sin OpenAI. */
export function buildOrderCifrasReading(order: StoreOrder): OrderReading {
  return { orderNumber: order.number, bullets: orderReadingBullets(order), via: "cifras", costEstimateCop: 0 };
}
