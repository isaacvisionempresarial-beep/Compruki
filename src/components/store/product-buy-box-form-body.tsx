"use client";

import { ProductBuyBoxVariantField } from "@/components/store/product-buy-box-variant-field";
import { ProductBuyBoxQuantityField } from "@/components/store/product-buy-box-quantity-field";
import { ProductBuyBoxFormBodyFoot } from "@/components/store/product-buy-box-form-body-foot";
import type { ProductBuyBoxFormProps } from "@/components/store/product-buy-box-form-types";

export function ProductBuyBoxFormBody({
  product,
  quantity,
  onQuantityChange,
  variant,
  onVariantChange,
  variantError,
  added,
  needsSizeChoice,
  canBuy,
  sizeLabelCap,
  nextQuantity,
  capped,
  already,
  onAddToCart,
  onGoCheckout,
  cartReady,
}: ProductBuyBoxFormProps & { cartReady: boolean }) {
  return (
    <>
      <ProductBuyBoxVariantField
        product={product}
        variant={variant}
        onVariantChange={onVariantChange}
        variantError={variantError}
        needsSizeChoice={needsSizeChoice}
        sizeLabelCap={sizeLabelCap}
      />
      <ProductBuyBoxQuantityField quantity={quantity} onQuantityChange={onQuantityChange} />
      <ProductBuyBoxFormBodyFoot
        product={product}
        canBuy={canBuy}
        cartReady={cartReady}
        nextQuantity={nextQuantity}
        already={already}
        capped={capped}
        needsSizeChoice={needsSizeChoice}
        onGoCheckout={onGoCheckout}
        onAddToCart={onAddToCart}
        added={added}
      />
    </>
  );
}
