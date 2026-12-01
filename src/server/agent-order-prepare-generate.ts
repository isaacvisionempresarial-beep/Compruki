import { listOrders } from "@/server/order-store";
import { rememberOrderPrepare } from "@/server/agent-order-prepare-cache";
import { buildOrderPrepareTemplate } from "@/server/agent-order-prepare-local";
import { generateOrderPrepareViaOpenAI } from "@/server/agent-order-prepare-generate-openai";
import type { OrderPreparePack } from "@/server/agent-order-prepare-types";

/**
 * AG-06 · preparar paquete de envío / sync (borrador).
 * No cambia el estado del pedido ni envía al proveedor.
 */
export async function generateOrderPrepare(orderNumber: string): Promise<OrderPreparePack | null> {
  const needle = orderNumber.trim();
  if (!needle) return null;
  const order = (await listOrders()).find((item) => item.number === needle || item.number === decodeURIComponent(needle));
  if (!order) return null;

  const { listSizeGuides } = await import("@/server/catalog-store");
  const sizeGuides = await listSizeGuides();
  const template = buildOrderPrepareTemplate(order, sizeGuides);

  const { openAIKeyConfigured } = await import("@/server/openai-client");
  if (!openAIKeyConfigured()) {
    rememberOrderPrepare(template);
    return template;
  }

  return generateOrderPrepareViaOpenAI(order, template);
}
