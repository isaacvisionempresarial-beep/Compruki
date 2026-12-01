"use client";

import { ProductBuyBoxFormTools } from "@/components/store/product-buy-box-form-tools";
import {
  ProductBuyBoxFormFootnotes,
  ProductBuyBoxFormPreview,
} from "@/components/store/product-buy-box-form-status";
import type { ProductBuyBoxFormBodyFootProps } from "@/components/store/product-buy-box-form-body-foot-props";

export function ProductBuyBoxFormBodyFoot({
  product,
  canBuy,
  cartReady,
  nextQuantity,
  already,
  capped,
  needsSizeChoice,
  onGoCheckout,
  onAddToCart,
  added,
}: ProductBuyBoxFormBodyFootProps) {
  return (
    <>
      <ProductBuyBoxFormPreview
        product={product}
        canBuy={canBuy}
        cartReady={cartReady}
        nextQuantity={nextQuantity}
        already={already}
        capped={capped}
      />
      <ProductBuyBoxFormTools
        product={product}
        canBuy={canBuy}
        needsSizeChoice={needsSizeChoice}
        onGoCheckout={onGoCheckout}
        onAddToCart={onAddToCart}
      />
      <ProductBuyBoxFormFootnotes added={added} />
    </>
  );
}
