"use client";

import { ProductBuyBoxFormTools } from "@/components/store/product-buy-box-form-tools";
import {
  ProductBuyBoxFormFootnotes,
  ProductBuyBoxFormPreview,
} from "@/components/store/product-buy-box-form-status";
import type { ProductBuyBoxFormProps } from "@/components/store/product-buy-box-form-types";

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
}: Pick<
  ProductBuyBoxFormProps,
  | "product"
  | "canBuy"
  | "nextQuantity"
  | "already"
  | "capped"
  | "needsSizeChoice"
  | "onGoCheckout"
  | "onAddToCart"
  | "added"
> & { cartReady: boolean }) {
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
