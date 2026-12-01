"use client";

import { LinesFormList } from "@/components/panel/order-panel-lines-form-list";
import { linesFormHiddenPayload } from "@/components/panel/order-panel-lines-form-payload";
import { LinesFormFooter } from "@/components/panel/order-panel-lines-form-footer";
import { useOrderPanelLinesForm } from "@/components/panel/use-order-panel-lines-form";
import type { OrderPanelLinesFormProps } from "@/components/panel/order-panel-lines-form-props";

export function LinesForm({ order, products, canManageOrderMoney }: OrderPanelLinesFormProps) {
  const { linesState, linesAction, linesPending, lines, setLines, choiceEpoch, canSave, helpCopy } = useOrderPanelLinesForm({ order, products, canManageOrderMoney });

  return (
    <form action={linesAction} className="mt-3 grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <input type="hidden" name="lines" value={linesFormHiddenPayload(lines)} />
      <LinesFormList orderId={order.id} products={products} lines={lines} setLines={setLines} canManageOrderMoney={canManageOrderMoney} choiceEpoch={choiceEpoch} />
      <LinesFormFooter helpCopy={helpCopy} error={linesState.orderId === order.id ? linesState.error : null} linesPending={linesPending} canSave={canSave} />
    </form>
  );
}
