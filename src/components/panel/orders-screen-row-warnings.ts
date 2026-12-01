import { confirmQueueNote, costQueueWarning, dispatchQueueNote, missingDepartmentNote, missingSizeNote, needsCatalogCost, needsCustomerNotice, needsIncidenceReason, needsReturnFreight, needsReturnReason, prepareQueueNote, readyToDispatch, readyToPrepare, type SizeGuide, type StoreOrder } from "@/lib/store-order";

export function rowWarnings(order: StoreOrder, guides: SizeGuide[], canManageOrderMoney = true) {
  const notes: string[] = [];
  const push = (note: string | null | false | undefined) => { if (note) notes.push(note); };
  const confirm = confirmQueueNote(order, guides);
  push(confirm);
  push(missingSizeNote(order, guides));
  push(needsIncidenceReason(order) && "Falta el motivo de la incidencia. El total guardado no cambia.");
  push(needsReturnReason(order) && "Falta el motivo de la devolución. El total guardado no cambia.");
  push(needsReturnFreight(order) && (canManageOrderMoney ? "Falta el flete de la devolución. El total guardado no cambia." : "Falta el flete de la devolución. Lo anota el propietario. El total guardado no cambia."));
  push(!confirm && missingDepartmentNote(order));
  push(readyToPrepare(order) && prepareQueueNote(order));
  push(readyToDispatch(order) && dispatchQueueNote(order));
  push(needsCustomerNotice(order) && "Falta avisarle al cliente. El total guardado no cambia.");
  if (needsCatalogCost(order) && notes.length < 2) push(canManageOrderMoney ? costQueueWarning(order) : "Falta el costo en el pedido. Lo copia el propietario. El total guardado no cambia.");
  return notes.slice(0, 2);
}
