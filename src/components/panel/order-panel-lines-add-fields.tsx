"use client";

import type { OrderableProduct } from "@/server/catalog-store";
import { AddProductQuantityField } from "@/components/panel/order-panel-lines-add-fields-quantity";
import { AddProductVariantField } from "@/components/panel/order-panel-lines-add-fields-variant";
import { AddProductSkuField } from "@/components/panel/order-panel-lines-add-fields-sku";

export function AddProductFormFields({
  orderId,
  products,
  sku,
  setSku,
  variant,
  setVariant,
  quantity,
  setQuantity,
  chosen,
  quantityReady,
  alreadyOnOrder,
  preview,
}: {
  orderId: string;
  products: OrderableProduct[];
  sku: string;
  setSku: (value: string) => void;
  variant: string;
  setVariant: (value: string) => void;
  quantity: string;
  setQuantity: (value: string) => void;
  chosen: OrderableProduct | undefined;
  quantityReady: boolean;
  alreadyOnOrder: boolean;
  preview: number | null;
}) {
  return (
    <>
      <AddProductSkuField
        orderId={orderId}
        products={products}
        sku={sku}
        setSku={setSku}
        setVariant={setVariant}
      />
      {chosen ? (
        <AddProductVariantField
          orderId={orderId}
          chosen={chosen}
          variant={variant}
          setVariant={setVariant}
        />
      ) : null}
      <AddProductQuantityField
        orderId={orderId}
        quantity={quantity}
        setQuantity={setQuantity}
        quantityReady={quantityReady}
        alreadyOnOrder={alreadyOnOrder}
        preview={preview}
      />
    </>
  );
}
