import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import {
  needsDepartment,
  needsSize,
  prepareDropiError,
  readyToPrepare,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";
import { scrubPrepareText } from "@/server/agent-order-prepare-local-scrub";

export function localBlockers(order: StoreOrder, sizeGuides: SizeGuide[] = []): string[] {
  const blockers: string[] = [];
  const dropiErr = prepareDropiError(order);
  if (dropiErr) blockers.push(scrubPrepareText(dropiErr));
  if (needsDepartment(order)) blockers.push("Falta el departamento en la entrega.");
  if (needsSize(order, sizeGuides)) blockers.push("Falta talla o tamaño en alguna línea.");
  if (order.lines.length === 0) blockers.push("El pedido no tiene líneas de producto.");
  if (["cancelado", "devuelto"].includes(order.status)) {
    blockers.push(`Estado «${STATUS_LABEL[order.status] ?? order.status}»: no se prepara envío.`);
  }
  return blockers;
}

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
