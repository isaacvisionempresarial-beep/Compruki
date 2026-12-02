import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";
import { localChecklistClosing } from "@/server/agent-order-prepare-local-closing";
export { localBlockers } from "@/server/agent-order-prepare-local-blockers";
export function localChecklist(order: StoreOrder, blockers: string[]): string[] {
  return [
    `${order.number} · estado «${STATUS_LABEL[order.status] ?? order.status}» · total guardado ${formatCop(order.total)}.`,
    order.providerRef?.trim() ? "Número de sincronización anotado: listo para copiar el paquete a mano." : "Sin número de sincronización: anótalo en Sync antes de preparar si aplica.",
    `Entrega: ${order.customerName} · ${order.city}${order.department ? ` · ${order.department}` : ""}.`,
    `${order.lines.length} línea${order.lines.length === 1 ? "" : "s"} · pago contra entrega.`,
    localChecklistClosing(order, blockers),
  ];
}
