import {
  confirmQueueNote,
  costQueueWarning,
  dispatchQueueNote,
  missingDepartmentNote,
  missingSizeNote,
  needsCatalogCost,
  needsCustomerNotice,
  needsIncidenceReason,
  needsReturnFreight,
  needsReturnReason,
  prepareQueueNote,
  readyToDispatch,
  readyToPrepare,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function rowWarnings(order: StoreOrder, guides: SizeGuide[], canManageOrderMoney = true) {
  const notes: string[] = [];
  const confirm = confirmQueueNote(order, guides);
  if (confirm) notes.push(confirm);
  const size = missingSizeNote(order, guides);
  if (size) notes.push(size);
  if (needsIncidenceReason(order)) notes.push("Falta el motivo de la incidencia. El total guardado no cambia.");
  if (needsReturnReason(order)) notes.push("Falta el motivo de la devolución. El total guardado no cambia.");
  if (needsReturnFreight(order)) {
    notes.push(
      canManageOrderMoney
        ? "Falta el flete de la devolución. El total guardado no cambia."
        : "Falta el flete de la devolución. Lo anota el propietario. El total guardado no cambia.",
    );
  }
  const department = missingDepartmentNote(order);
  if (department && !confirm) notes.push(department);
  if (readyToPrepare(order)) notes.push(prepareQueueNote(order));
  if (readyToDispatch(order)) notes.push(dispatchQueueNote(order));
  if (needsCustomerNotice(order)) notes.push("Falta avisarle al cliente. El total guardado no cambia.");
  if (needsCatalogCost(order) && notes.length < 2) {
    notes.push(
      canManageOrderMoney
        ? costQueueWarning(order)
        : "Falta el costo en el pedido. Lo copia el propietario. El total guardado no cambia.",
    );
  }
  return notes.slice(0, 2);
}