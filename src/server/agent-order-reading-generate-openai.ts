import { STATUS_LABEL } from "@/lib/demo-data";
import { rememberOrderReading } from "@/server/agent-order-reading-cache";
import { orderReadingLineSummary } from "@/server/agent-order-reading-local";
import { parseOpenAIOrderReading } from "@/server/agent-order-reading-parse";
import type { OrderReading } from "@/server/agent-order-reading-types";
import type { StoreOrder } from "@/lib/store-order";

export async function tryOpenAIOrderReading(
  order: StoreOrder,
  cifras: OrderReading,
): Promise<OrderReading> {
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
