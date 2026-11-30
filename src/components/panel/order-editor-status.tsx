import Link from "next/link";
import { moneyNote } from "@/components/panel/order-panel-forms";
import { cx } from "@/lib/cx";
import { formatCop } from "@/lib/format";
import {
  accountHoldNote,
  awaitsDropiNumber,
  collectedWithoutCost,
  confirmQueueNote,
  costDrift,
  costDriftNote,
  dispatchQueueNote,
  missingDepartmentNote,
  missingSizeNote,
  needsClosedDropiNumber,
  needsIncidenceDropiNumber,
  needsIncidenceReason,
  needsReturnFreight,
  needsReturnReason,
  orderCostCopyNote,
  orderDetailSectionHref,
  orderMargin,
  orderPriceStayNote,
  prepareQueueNote,
  priceDrift,
  readyToConfirm,
  readyToDispatch,
  readyToPrepare,
  syncFocusHref,
  type CostGuide,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function OrderEditorStatus({
  order,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
  actionError,
}: {
  order: StoreOrder;
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
  actionError: string | null;
}) {
  const margin = orderMargin(order);
  const costNote = costDriftNote(costDrift(order, costGuides));
  const copyNote = orderCostCopyNote(order, costGuides);
  const priceStay = orderPriceStayNote(order, priceGuides);
  const departmentNote = missingDepartmentNote(order);
  const sizeNote = missingSizeNote(order, sizeGuides);

  return (
    <section
      className="elevate-1 mt-5 rounded-[14px] border border-line bg-card px-3 py-2"
      aria-labelledby="pedido-resumen"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Situación</p>
      <h2 id="pedido-resumen" className="mt-0.5 scroll-mt-24 text-sm font-semibold">
        Estado
      </h2>
      <p className="mt-2 text-sm font-extrabold tabular-nums">Total guardado {formatCop(order.total)}</p>
      <p className={cx("mt-1 text-xs leading-5", collectedWithoutCost(order) ? "text-warning" : "text-muted")}>
        {moneyNote(order, margin)}
      </p>
      {priceStay ? <p className="mt-2 text-sm leading-5 text-warning">{priceStay}</p> : null}
      {costNote ? <p className="mt-2 text-sm leading-5 text-warning">{costNote}</p> : null}
      {copyNote ? <p className="mt-1 text-sm leading-5">{copyNote}</p> : null}
      {priceDrift(order, priceGuides).length > 0 || costNote ? (
        accountHoldNote(order.status) ? (
          <p className="mt-2 text-sm leading-5 text-warning">{accountHoldNote(order.status)}</p>
        ) : null
      ) : null}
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
      {order.campaignEntry ? (
        <p className="mt-1 text-xs text-accent-strong">
          Entró por campaña. No es gasto publicitario. El total guardado es el precio publicado de ese momento.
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
    </section>
  );
}
