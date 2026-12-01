import {
  needsIncidenceReason,
  needsReturnFreight,
  needsReturnReason,
  type StoreOrder,
} from "@/lib/store-order";

export function OrderEditorStatusQueuesFlags({
  order,
  canManageOrderMoney,
}: {
  order: StoreOrder;
  canManageOrderMoney: boolean;
}) {
  return (
    <>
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
    </>
  );
}
