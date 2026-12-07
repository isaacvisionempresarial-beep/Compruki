"use client";

import { ProductBuyBoxVariantField } from "@/components/store/product-buy-box-variant-field";
import { ProductBuyBoxQuantityField } from "@/components/store/product-buy-box-quantity-field";
import { ProductBuyBoxFormBodyFoot } from "@/components/store/product-buy-box-form-body-foot";
import type { ProductBuyBoxFormProps } from "@/components/store/product-buy-box-form-types";

export function ProductBuyBoxFormBody(props: ProductBuyBoxFormProps & { cartReady: boolean }) {
  return (
    <>
      <ProductBuyBoxVariantField {...props} />
      <ProductBuyBoxQuantityField
        quantity={props.quantity}
        onQuantityChange={props.onQuantityChange}
        maxQty={props.product.maxOrderQty}
      />
      <ProductBuyBoxFormBodyFoot {...props} />
    </>
  );
}
