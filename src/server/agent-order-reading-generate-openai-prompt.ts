import { STATUS_LABEL } from "@/lib/demo-data";
import { orderReadingLineSummary } from "@/server/agent-order-reading-local";
import type { StoreOrder } from "@/lib/store-order";

export const ORDER_READING_SYSTEM = [
  "Eres AG-06 Gestor de Pedidos de COMPRUKI (panel dueño, Colombia).",
  "Devuelve SOLO JSON: {bullets: string[]} con 2 a 4 frases cortas.",
  "Usa únicamente los datos del pedido. No inventes sync, pagos ni fechas de entrega.",
  "Recuerda: es lectura; no cambia el pedido ni cobra. El total guardado no es dinero cobrado.",
  "No menciones Dropi, OpenAI ni proveedores. Español colombiano claro.",
  "No repitas teléfono, documento ni dirección completa.",
].join(" ");

export function orderReadingUserPayload(order: StoreOrder) {
  return {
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
  };
}
