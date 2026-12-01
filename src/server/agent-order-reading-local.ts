import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";
import type { OrderReading } from "@/server/agent-order-reading-types";

export function scrubOrderReadingText(text: string) {
  return text
    .replace(/\bDropi\b/gi, "")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

function lineSummary(order: StoreOrder) {
  return order.lines.map((line) => ({
    sku: line.sku,
    title: line.title,
    quantity: line.quantity,
    unitPrice: line.unitPrice,
    variant: line.variant ?? null,
    hasCost: typeof line.unitCost === "number",
  }));
}

export function orderReadingLineSummary(order: StoreOrder) {
  return lineSummary(order);
}

/** Lectura determinista del pedido. Sin OpenAI. */
export function buildOrderCifrasReading(order: StoreOrder): OrderReading {
  const status = STATUS_LABEL[order.status] ?? order.status;
  const bullets = [
    `${order.number}: estado ${status}${order.collected ? " · cobro marcado" : ""}. Lectura: no cambia el pedido ni cobra.`,
    `Total guardado ${formatCop(order.total)} · ${order.lines.length} línea${order.lines.length === 1 ? "" : "s"} · ${order.city}${
      order.department ? ` (${order.department})` : ""
    }.`,
  ];
  if (order.providerRef?.trim()) {
    bullets.push(`Hay número de sincronización anotado. Anotarlo no crea el pedido en el proveedor.`);
  } else if (order.status !== "pendiente_confirmacion" && order.status !== "cancelado") {
    bullets.push(`Sin número de sincronización anotado. La sync manual no cambia el total guardado.`);
  }
  const missingCost = order.lines.filter((line) => typeof line.unitCost !== "number").length;
  if (missingCost > 0) {
    bullets.push(`${missingCost} línea${missingCost === 1 ? "" : "s"} sin costo de ficha. El margen estimado no es utilidad realizada.`);
  }
  return {
    orderNumber: order.number,
    bullets,
    via: "cifras",
    costEstimateCop: 0,
  };
}