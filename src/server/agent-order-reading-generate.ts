import { listOrders } from "@/server/order-store";
import { rememberOrderReading } from "@/server/agent-order-reading-cache";
import { buildOrderCifrasReading } from "@/server/agent-order-reading-local";
import { tryOpenAIOrderReading } from "@/server/agent-order-reading-generate-openai";
import type { OrderReading } from "@/server/agent-order-reading-types";

/** AG-06 lite · lectura del pedido: OpenAI si responde; si no, cifras locales. No cambia estado, sync ni totales. */
export async function generateOrderReading(orderNumber: string): Promise<OrderReading | null> {
  const needle = orderNumber.trim();
  const order = needle ? (await listOrders()).find((item) => item.number === needle || item.number === decodeURIComponent(needle)) : undefined;
  if (!order) return null;
  const cifras = buildOrderCifrasReading(order);
  if ((await import("@/server/openai-client")).openAIKeyConfigured()) return tryOpenAIOrderReading(order, cifras);
  rememberOrderReading(cifras); return cifras;
}
