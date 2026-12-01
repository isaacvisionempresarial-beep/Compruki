import {
  awaitsDropiNumber,
  catalogCostQueueNote,
  collectedWithoutCost,
  missingSizeNote,
  needsBuyerNoteReview,
  needsClosedDepartment,
  needsClosedDropiNumber,
  needsCustomerNotice,
  needsDepartment,
  needsIncidenceDropiNumber,
  needsIncidenceReason,
  needsReturnFreight,
  needsReturnReason,
  readyToConfirm,
  readyToDispatch,
  readyToPrepare,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function orderMatchHaystackFlags(order: StoreOrder, guides: SizeGuide[]) {
  return [
    awaitsDropiNumber(order) || needsClosedDropiNumber(order) || needsIncidenceDropiNumber(order)
      ? "dropi"
      : "",
    needsDepartment(order) || needsClosedDepartment(order) ? "departamento" : "",
    missingSizeNote(order, guides),
    catalogCostQueueNote(order),
    collectedWithoutCost(order) ? "utilidad" : "",
    needsBuyerNoteReview(order) ? "aviso comprador cliente" : "",
    needsCustomerNotice(order) ? "avisar aviso" : "",
    needsIncidenceReason(order) ? "motivo incidencia" : "",
    needsReturnReason(order) ? "motivo devolución" : "",
    needsReturnFreight(order) ? "flete devolución" : "",
    readyToConfirm(order, guides) ? "confirmar" : "",
    readyToPrepare(order) ? "preparación preparar" : "",
    readyToDispatch(order) ? "despacho preparación" : "",
  ];
}
