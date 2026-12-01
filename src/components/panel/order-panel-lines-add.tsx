"use client";

import { useActionState, useState } from "react";
import type { StoreOrder } from "@/lib/store-order";
import type { OrderableProduct } from "@/server/catalog-store";
import { addOrderLineAction } from "@/server/store-actions";
import { AddProductFormEmpty } from "@/components/panel/order-panel-lines-add-empty";
import { AddProductFormFields } from "@/components/panel/order-panel-lines-add-fields";
import { AddProductFormSubmit } from "@/components/panel/order-panel-lines-add-submit";
import { initialState } from "@/components/panel/order-panel-shared";

export function AddProductForm({ order, products }: { order: StoreOrder; products: OrderableProduct[] }) {
  const [sku, setSku] = useState("");
  const [variant, setVariant] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [addState, addAction, addPending] = useActionState(addOrderLineAction, initialState);
  const chosen = products.find((product) => product.sku === sku);
  const nextVariant = chosen && chosen.variants.length > 0 ? variant.trim() : "";
  const needsChoice = Boolean(chosen && chosen.variants.length > 0 && !nextVariant);
  const qty = Number(quantity);
  const quantityReady = Number.isInteger(qty) && qty >= 1 && qty <= 5;
  const alreadyOnOrder = Boolean(
    chosen && order.lines.some((line) => line.sku === chosen.sku && (line.variant ?? "") === nextVariant),
  );
  const canAdd = Boolean(sku) && !needsChoice && quantityReady && !alreadyOnOrder;
  const preview = canAdd && chosen ? order.total + chosen.price * qty : null;

  if (products.length === 0) {
    return <AddProductFormEmpty />;
  }

  return (
    <form action={addAction} className="mt-3 grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <input type="hidden" name="variant" value={nextVariant} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Alta</p>
      <AddProductFormFields
        orderId={order.id}
        products={products}
        sku={sku}
        setSku={setSku}
        variant={variant}
        setVariant={setVariant}
        quantity={quantity}
        setQuantity={setQuantity}
        chosen={chosen}
        quantityReady={quantityReady}
        alreadyOnOrder={alreadyOnOrder}
        preview={preview}
      />
      <AddProductFormSubmit
        orderId={order.id}
        error={addState.orderId === order.id ? addState.error : null}
        addPending={addPending}
        canAdd={canAdd}
      />
    </form>
  );
}
