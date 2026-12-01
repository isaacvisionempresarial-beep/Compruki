"use client";

import { ProductBuyBoxForm } from "@/components/store/product-buy-box-form";
import { ProductBuyBoxTrust } from "@/components/store/product-buy-box-trust";
import type { ProductBuyBoxProps } from "@/components/store/product-buy-box-props";

export function ProductBuyBoxMain({
  product,
  buyFormId,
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
}: Omit<ProductBuyBoxProps, "descriptionParagraphs" | "descriptionIsLong">) {
  return (
    <>
      <ProductBuyBoxForm
        product={product}
        buyFormId={buyFormId}
        quantity={quantity}
        onQuantityChange={onQuantityChange}
        variant={variant}
        onVariantChange={onVariantChange}
        variantError={variantError}
        added={added}
        needsSizeChoice={needsSizeChoice}
        canBuy={canBuy}
        sizeLabelCap={sizeLabelCap}
        nextQuantity={nextQuantity}
        capped={capped}
        already={already}
        onAddToCart={onAddToCart}
        onGoCheckout={onGoCheckout}
      />
      <ProductBuyBoxTrust />
    </>
  );
}
