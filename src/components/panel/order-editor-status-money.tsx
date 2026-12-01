import { moneyNote } from "@/components/panel/order-panel-forms";
import { cx } from "@/lib/cx";
import { formatCop } from "@/lib/format";
import {
  accountHoldNote,
  collectedWithoutCost,
  costDrift,
  costDriftNote,
  orderCostCopyNote,
  orderMargin,
  orderPriceStayNote,
  priceDrift,
  type CostGuide,
  type PriceGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function OrderEditorStatusMoney({
  order,
  priceGuides,
  costGuides,
}: {
  order: StoreOrder;
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
}) {
  const margin = orderMargin(order);
  const costNote = costDriftNote(costDrift(order, costGuides));
  const copyNote = orderCostCopyNote(order, costGuides);
  const priceStay = orderPriceStayNote(order, priceGuides);

  return (
    <>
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
      {order.campaignEntry ? (
        <p className="mt-1 text-xs text-accent-strong">
          Entró por campaña. No es gasto publicitario. El total guardado es el precio publicado de ese momento.
        </p>
      ) : null}
    </>
  );
}