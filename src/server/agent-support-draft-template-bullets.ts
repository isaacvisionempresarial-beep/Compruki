import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";

export function supportDraftBullets(order: StoreOrder): string[] {
  const status = STATUS_LABEL[order.status] ?? order.status, reason = order.customerReason?.trim() || "Sin motivo anotado.";
  const bullets = [
    `${order.number} está en «${status}». Revisar motivo: ${reason.slice(0, 120)}`, `Total guardado ${formatCop(order.total)}. Resolver o devolver no cobra en el sitio.`,
    order.providerRef?.trim() ? "Hay número de sincronización anotado: contrastar con el proveedor a mano." : "Sin número de sincronización: anótalo si aplica antes de cerrar el caso.",
  ];
  if (order.status === "incidencia" && !order.customerReason?.trim()) bullets.push("Falta el motivo de la incidencia antes de resolverla.");
  return bullets;
}
