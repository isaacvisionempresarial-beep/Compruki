"use client";

import { AddProductQuantityField } from "@/components/panel/order-panel-lines-add-fields-quantity";
import { AddProductVariantField } from "@/components/panel/order-panel-lines-add-fields-variant";
import { AddProductSkuField } from "@/components/panel/order-panel-lines-add-fields-sku";
import type { AddProductFormFieldsProps } from "@/components/panel/order-panel-lines-add-fields-props";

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
}: AddProductFormFieldsProps) {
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