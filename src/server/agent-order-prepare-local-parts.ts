import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import { readyToPrepare, type StoreOrder } from "@/lib/store-order";

export { localBlockers } from "@/server/agent-order-prepare-local-blockers";

export function localChecklist(order: StoreOrder, blockers: string[]): string[] {
  const status = STATUS_LABEL[order.status] ?? order.status;
  const items = [
    `${order.number} · estado «${status}» · total guardado ${formatCop(order.total)}.`,
    order.providerRef?.trim()
      ? "Número de sincronización anotado: listo para copiar el paquete a mano."
      : "Sin número de sincronización: anótalo en Sync antes de preparar si aplica.",
    `Entrega: ${order.customerName} · ${order.city}${order.department ? ` · ${order.department}` : ""}.`,
    `${order.lines.length} línea${order.lines.length === 1 ? "" : "s"} · pago contra entrega.`,
  ];
  if (readyToPrepare(order) && blockers.length === 0) {
    items.push("Listo para pasar a preparación a mano. Generar este paquete no cambia el estado ni crea el pedido en el proveedor.");
  } else if (blockers.length > 0) {
    items.push("Hay bloqueos: resuélvelos antes de marcar preparación.");
  } else {
    items.push("Revisa el estado y la entrega; este paquete es solo borrador interno.");
  }
  return items;
}
