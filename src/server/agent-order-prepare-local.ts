import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import {
  dropiHandoffText,
  needsDepartment,
  needsSize,
  prepareDropiError,
  readyToPrepare,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";
import type { OrderPreparePack } from "@/server/agent-order-prepare-types";

export function scrubPrepareText(text: string) {
  return text
    .replace(/\bDropi\b/gi, "sincronización")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

function localBlockers(order: StoreOrder, sizeGuides: SizeGuide[] = []): string[] {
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

function localChecklist(order: StoreOrder, blockers: string[]): string[] {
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

/** Plantilla local sin modelo. */
export function buildOrderPrepareTemplate(order: StoreOrder, sizeGuides: SizeGuide[] = []): OrderPreparePack {
  const blockers = localBlockers(order, sizeGuides);
  return {
    orderNumber: order.number,
    ready: blockers.length === 0 && (readyToPrepare(order) || order.status === "confirmado"),
    blockers,
    checklist: localChecklist(order, blockers),
    handoffText: dropiHandoffText(order),
    via: "plantilla",
    costEstimateCop: 0,
  };
}