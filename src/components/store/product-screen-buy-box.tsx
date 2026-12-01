"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { ProductBuyBox } from "@/components/store/product-buy-box";
import type { useProductScreen } from "@/components/store/use-product-screen";

type Screen = ReturnType<typeof useProductScreen>;

export function ProductScreenBuyBox({
  product,
  buyFormId,
  screen,
}: {
  product: PublicProduct;
  buyFormId: string;
  screen: Screen;
}) {
  return (
    <ProductBuyBox
      product={product}
      buyFormId={buyFormId}
      descriptionParagraphs={screen.descriptionParagraphs}
      descriptionIsLong={screen.descriptionIsLong}
      quantity={screen.quantity}
      onQuantityChange={screen.setQuantity}
      variant={screen.variant}
      onVariantChange={screen.selectVariant}
      variantError={screen.variantError}
      added={screen.added}
      needsSizeChoice={screen.needsSizeChoice}
      canBuy={screen.canBuy}
      sizeLabelCap={screen.sizeLabelCap}
      nextQuantity={screen.nextQuantity}
      capped={screen.capped}
      already={screen.already}
      onAddToCart={screen.addToCart}
      onGoCheckout={screen.goCheckout}
    />
  );
}
