import Link from "next/link";
import {
  awaitsDropiNumber,
  confirmQueueNote,
  dispatchQueueNote,
  missingDepartmentNote,
  missingSizeNote,
  needsClosedDropiNumber,
  needsIncidenceDropiNumber,
  needsIncidenceReason,
  needsReturnFreight,
  needsReturnReason,
  orderDetailSectionHref,
  prepareQueueNote,
  readyToConfirm,
  readyToDispatch,
  readyToPrepare,
  syncFocusHref,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function OrderEditorStatusQueues({
  order,
  sizeGuides,
  canManageOrderMoney,
  actionError,
}: {
  order: StoreOrder;
  sizeGuides: SizeGuide[];
  canManageOrderMoney: boolean;
  actionError: string | null;
}) {
  const departmentNote = missingDepartmentNote(order);
  const sizeNote = missingSizeNote(order, sizeGuides);

  return (
    <>
      {readyToConfirm(order, sizeGuides) ? (
        <p className="mt-2 text-xs leading-5 text-warning">{confirmQueueNote(order, sizeGuides)}</p>
      ) : departmentNote ? (
        <p className="mt-2 text-xs leading-5 text-warning">{departmentNote}</p>
      ) : null}
      {sizeNote ? <p className="mt-1 text-xs leading-5 text-warning">{sizeNote}</p> : null}
      {needsIncidenceReason(order) ? (
        <p className="mt-1 text-xs leading-5 text-warning">Falta el motivo de la incidencia. Sin él no se resuelve.</p>
      ) : null}
      {needsReturnReason(order) ? (
        <p className="mt-1 text-xs leading-5 text-warning">Falta el motivo de la devolución.</p>
      ) : null}
      {needsReturnFreight(order) ? (
        <p className="mt-1 text-xs leading-5 text-warning">
          Falta el flete de devolución. Vacío no resta.
          {canManageOrderMoney ? "" : " Lo anota el propietario."}
        </p>
      ) : null}
      {awaitsDropiNumber(order) || needsIncidenceDropiNumber(order) || needsClosedDropiNumber(order) ? (
        <p className="mt-1 text-xs leading-5 text-warning">
          Falta número Dropi —{" "}
          <Link
            href={orderDetailSectionHref(order.number, "pedido-dropi")}
            className="font-semibold underline decoration-warning/40 underline-offset-2 hover:decoration-warning"
          >
            ver en este pedido
          </Link>
          {" · "}
          <Link
            href={syncFocusHref(order.number)}
            className="font-semibold underline decoration-warning/40 underline-offset-2 hover:decoration-warning"
          >
            abrir Sincronización
          </Link>
          .
        </p>
      ) : null}
      {readyToPrepare(order) ? (
        <p className="mt-1 text-xs leading-5 text-warning">{prepareQueueNote(order)}</p>
      ) : null}
      {readyToDispatch(order) ? (
        <p className="mt-1 text-xs leading-5 text-warning">{dispatchQueueNote(order)}</p>
      ) : null}
      {actionError ? (
        <p role="alert" className="mt-2 text-xs font-semibold text-danger">
          {actionError}
        </p>
      ) : null}
    </>
  );
}