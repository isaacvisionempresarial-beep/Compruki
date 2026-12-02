import { moneyNote } from "@/components/panel/order-panel-forms";
import { cx } from "@/lib/cx";
import { formatCop } from "@/lib/format";
import type { OrderEditorStatusMoneyProps } from "@/components/panel/order-editor-status-money-props";
import { OrderEditorStatusMoneyNotes } from "@/components/panel/order-editor-status-money-notes";
import { collectedWithoutCost, orderMargin } from "@/lib/store-order";

export function OrderEditorStatusMoney({ order, priceGuides, costGuides }: OrderEditorStatusMoneyProps) {
  return (
    <><p className="mt-2 text-sm font-extrabold tabular-nums">Total guardado {formatCop(order.total)}</p>
      <p className={cx("mt-1 text-xs leading-5", collectedWithoutCost(order) ? "text-warning" : "text-muted")}>{moneyNote(order, orderMargin(order))}</p>
      <OrderEditorStatusMoneyNotes order={order} priceGuides={priceGuides} costGuides={costGuides} />
    </>
  );
}
