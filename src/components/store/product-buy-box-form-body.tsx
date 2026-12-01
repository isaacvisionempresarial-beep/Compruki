"use client";

import { ProductBuyBoxVariantField } from "@/components/store/product-buy-box-variant-field";
import { ProductBuyBoxQuantityField } from "@/components/store/product-buy-box-quantity-field";
import { ProductBuyBoxFormTools } from "@/components/store/product-buy-box-form-tools";
import {
  ProductBuyBoxFormFootnotes,
  ProductBuyBoxFormPreview,
} from "@/components/store/product-buy-box-form-status";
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
