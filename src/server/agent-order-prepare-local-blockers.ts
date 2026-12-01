import { STATUS_LABEL } from "@/lib/demo-data";
import { needsDepartment, needsSize, prepareDropiError, type SizeGuide, type StoreOrder } from "@/lib/store-order";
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
