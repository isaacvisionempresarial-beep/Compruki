import type { OrderEditorStatusMoneyProps } from "@/components/panel/order-editor-status-money-props";
import { accountHoldNote, costDrift, costDriftNote, orderCostCopyNote, orderPriceStayNote, priceDrift } from "@/lib/store-order";

export function OrderEditorStatusMoneyNotes({ order, priceGuides, costGuides }: OrderEditorStatusMoneyProps) {
  const costNote = costDriftNote(costDrift(order, costGuides)); const copyNote = orderCostCopyNote(order, costGuides); const priceStay = orderPriceStayNote(order, priceGuides);
  return (
    <>
      {priceStay ? <p className="mt-2 text-sm leading-5 text-warning">{priceStay}</p> : null}
      {costNote ? <p className="mt-2 text-sm leading-5 text-warning">{costNote}</p> : null}
      {copyNote ? <p className="mt-1 text-sm leading-5">{copyNote}</p> : null}
      {priceDrift(order, priceGuides).length > 0 || costNote ? (accountHoldNote(order.status) ? <p className="mt-2 text-sm leading-5 text-warning">{accountHoldNote(order.status)}</p> : null) : null}
      {order.campaignEntry ? <p className="mt-1 text-xs text-accent-strong">Entró por campaña. No es gasto publicitario. El total guardado es el precio publicado de ese momento.</p> : null}
    </>
  );
}
