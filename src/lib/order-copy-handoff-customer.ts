import { formatCop } from "@/lib/format";
import type { CopyOrder } from "@/lib/order-copy-types";
import { handoffAddressLines, handoffProductLines } from "@/lib/order-copy-handoff-lines";

/** Vista previa de entrega para el comprador. Sin nombres de plataformas de envío. */
export function customerDeliveryPreviewText(order: CopyOrder) {
  return [
    ...handoffAddressLines(order),
    "Pago: contra entrega. Nadie cobra al ver este texto.",
    "Productos:",
    ...handoffProductLines(order),
    `Total guardado: ${formatCop(order.total)}`,
    "El envío no está incluido y se acuerda aparte. Sin guía ni fecha prometida.",
    order.providerRef ? `Número de seguimiento anotado: ${order.providerRef}` : "",
    "Esto no cobra ni cambia el total guardado.",
  ].filter(Boolean).join("\n");
}
