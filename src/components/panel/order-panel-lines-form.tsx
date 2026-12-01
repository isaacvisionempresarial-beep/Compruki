"use client";

import { useActionState } from "react";
import { type StoreOrder } from "@/lib/store-order";
import type { OrderableProduct } from "@/server/catalog-store";
import { saveOrderLinesAction } from "@/server/store-actions";
import { LinesFormItem } from "@/components/panel/order-panel-lines-form-item";
import { initialState } from "@/components/panel/order-panel-shared";
import { linesFormDerived } from "@/components/panel/order-panel-lines-form-derived";
import { useOrderPanelLinesFormSync } from "@/components/panel/order-panel-lines-form-sync";
import { LinesFormFooter } from "@/components/panel/order-panel-lines-form-footer";

export function LinesForm({
  order,
  products,
  canManageOrderMoney,
}: {
  order: StoreOrder;
  products: OrderableProduct[];
  canManageOrderMoney: boolean;
}) {
  const [linesState, linesAction, linesPending] = useActionState(saveOrderLinesAction, initialState);
  const { lines, setLines, choiceEpoch, signature } = useOrderPanelLinesFormSync(order, linesState);
  const { canSave, helpCopy } = linesFormDerived(order, lines, products, canManageOrderMoney, signature);

  return (
    <form action={linesAction} className="mt-3 grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <input
        type="hidden"
        name="lines"
        value={JSON.stringify(
          lines.map((line) => ({
            sku: line.sku,
            variant: line.sourceVariant,
            nextVariant: line.variant ?? "",
            quantity: Number(line.quantity),
          })),
        )}
      />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Líneas</p>
      <p className="mt-0.5 text-sm font-semibold">Productos del pedido</p>
      <ul className="mt-2 grid gap-3">
        {lines.map((line, index) => (
          <LinesFormItem
            key={`${line.sku}:${line.sourceVariant}:${index}`}
            line={line}
            index={index}
            orderId={order.id}
            products={products}
            lines={lines}
            setLines={setLines}
            canManageOrderMoney={canManageOrderMoney}
            choiceEpoch={choiceEpoch}
          />
        ))}
      </ul>
      <LinesFormFooter
        helpCopy={helpCopy}
        error={linesState.orderId === order.id ? linesState.error : null}
        linesPending={linesPending}
        canSave={canSave}
      />
    </form>
  );
}
