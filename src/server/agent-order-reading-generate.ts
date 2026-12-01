import { STATUS_LABEL } from "@/lib/demo-data";
import { listOrders } from "@/server/order-store";
import { rememberOrderReading } from "@/server/agent-order-reading-cache";
import {
  buildOrderCifrasReading,
  orderReadingLineSummary,
} from "@/server/agent-order-reading-local";
import { parseOpenAIOrderReading } from "@/server/agent-order-reading-parse";
import type { OrderReading } from "@/server/agent-order-reading-types";

/**
 * AG-06 lite · lectura del pedido: OpenAI si responde; si no, cifras locales.
 * No cambia estado, sync ni totales.
 */
export async function generateOrderReading(orderNumber: string): Promise<OrderReading | null> {
  const needle = orderNumber.trim();
  if (!needle) return null;
  const order = (await listOrders()).find((item) => item.number === needle || item.number === decodeURIComponent(needle));
  if (!order) return null;

  const cifras = buildOrderCifrasReading(order);
  const { openAIKeyConfigured } = await import("@/server/openai-client");
  if (!openAIKeyConfigured()) {
    rememberOrderReading(cifras);
    return cifras;
  }

  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const system = [
      "Eres AG-06 Gestor de Pedidos de COMPRUKI (panel dueño, Colombia).",
      "Devuelve SOLO JSON: {bullets: string[]} con 2 a 4 frases cortas.",
      "Usa únicamente los datos del pedido. No inventes sync, pagos ni fechas de entrega.",
      "Recuerda: es lectura; no cambia el pedido ni cobra. El total guardado no es dinero cobrado.",
      "No menciones Dropi, OpenAI ni proveedores. Español colombiano claro.",
      "No repitas teléfono, documento ni dirección completa.",
    ].join(" ");

    const completion = await chatJsonCompletion({
      system,
      user: JSON.stringify({
        number: order.number,
        status: order.status,
        statusLabel: STATUS_LABEL[order.status],
        collected: order.collected,
        total: order.total,
        city: order.city,
        department: order.department ?? null,
        hasProviderRef: Boolean(order.providerRef?.trim()),
        hasCustomerReason: Boolean(order.customerReason?.trim()),
        lineCount: order.lines.length,
        lines: orderReadingLineSummary(order),
        payment: "contra_entrega",
      }),
      maxTokens: 380,
    });

    if (!completion.ok) {
      rememberOrderReading(cifras);
      return cifras;
    }

    const bullets = parseOpenAIOrderReading(completion.text);
    if (!bullets) {
      rememberOrderReading(cifras);
      return cifras;
    }

    const reading: OrderReading = {
      orderNumber: order.number,
      bullets,
      via: "openai",
      costEstimateCop: completion.costEstimateCop,
    };
    rememberOrderReading(reading);
    return reading;
  } catch {
    rememberOrderReading(cifras);
    return cifras;
  }
}