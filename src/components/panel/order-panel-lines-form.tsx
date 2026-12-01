"use client";

import { useActionState } from "react";
import { saveOrderLinesAction } from "@/server/store-actions";
import { LinesFormList } from "@/components/panel/order-panel-lines-form-list";
import { initialState } from "@/components/panel/order-panel-shared";
import { linesFormDerived } from "@/components/panel/order-panel-lines-form-derived";
import { linesFormHiddenPayload } from "@/components/panel/order-panel-lines-form-payload";
import { useOrderPanelLinesFormSync } from "@/components/panel/order-panel-lines-form-sync";
import { LinesFormFooter } from "@/components/panel/order-panel-lines-form-footer";
import type { OrderPanelLinesFormProps } from "@/components/panel/order-panel-lines-form-props";

export function LinesForm({ order, products, canManageOrderMoney }: OrderPanelLinesFormProps) {
  const [linesState, linesAction, linesPending] = useActionState(saveOrderLinesAction, initialState);
  const { lines, setLines, choiceEpoch, signature } = useOrderPanelLinesFormSync(order, linesState);
  const { canSave, helpCopy } = linesFormDerived(order, lines, products, canManageOrderMoney, signature);

  return (
    <form action={linesAction} className="mt-3 grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <input type="hidden" name="lines" value={linesFormHiddenPayload(lines)} />
      <LinesFormList orderId={order.id} products={products} lines={lines} setLines={setLines} canManageOrderMoney={canManageOrderMoney} choiceEpoch={choiceEpoch} />
      <LinesFormFooter helpCopy={helpCopy} error={linesState.orderId === order.id ? linesState.error : null} linesPending={linesPending} canSave={canSave} />
    </form>
  );
}
