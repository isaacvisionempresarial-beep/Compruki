"use client";

import { useActionState } from "react";
import type { StoreOrder } from "@/lib/store-order";
import type { OrderableProduct } from "@/server/catalog-store";
import { addOrderLineAction } from "@/server/store-actions";
import { AddProductFormEmpty } from "@/components/panel/order-panel-lines-add-empty";
import { AddProductFormFields } from "@/components/panel/order-panel-lines-add-fields";
import { AddProductFormSubmit } from "@/components/panel/order-panel-lines-add-submit";
import { initialState } from "@/components/panel/order-panel-shared";
import { useOrderPanelLinesAddState } from "@/components/panel/use-order-panel-lines-add-state";

export function AddProductForm({ order, products }: { order: StoreOrder; products: OrderableProduct[] }) {
  const [addState, addAction, addPending] = useActionState(addOrderLineAction, initialState);
  const state = useOrderPanelLinesAddState(order, products);

  if (products.length === 0) {
    return <AddProductFormEmpty />;
  }

  return (
    <form action={addAction} className="mt-3 grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <input type="hidden" name="variant" value={state.nextVariant} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Alta</p>
      <AddProductFormFields
        orderId={order.id}
        products={products}
        sku={state.sku}
        setSku={state.setSku}
        variant={state.variant}
        setVariant={state.setVariant}
        quantity={state.quantity}
        setQuantity={state.setQuantity}
        chosen={state.chosen}
        quantityReady={state.quantityReady}
        alreadyOnOrder={state.alreadyOnOrder}
        preview={state.preview}
      />
      <AddProductFormSubmit
        orderId={order.id}
        error={addState.orderId === order.id ? addState.error : null}
        addPending={addPending}
        canAdd={state.canAdd}
      />
    </form>
  );
}