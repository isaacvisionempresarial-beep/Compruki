"use client";

import { AddProductQuantityField } from "@/components/panel/order-panel-lines-add-fields-quantity";
import { AddProductVariantField } from "@/components/panel/order-panel-lines-add-fields-variant";
import { AddProductSkuField } from "@/components/panel/order-panel-lines-add-fields-sku";
import type { AddProductFormFieldsProps } from "@/components/panel/order-panel-lines-add-fields-props";

export function AddProductFormFields(props: AddProductFormFieldsProps) {
  const { orderId, products, sku, setSku, variant, setVariant, chosen } = props;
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
      <AddProductQuantityField {...props} />
    </>
  );
}
