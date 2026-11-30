"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { ProductBuyBoxForm } from "@/components/store/product-buy-box-form";
import { ProductBuyBoxIntro } from "@/components/store/product-buy-box-intro";
import { ProductBuyBoxTrust } from "@/components/store/product-buy-box-trust";

export function ProductBuyBox({
  product,
  buyFormId,
  descriptionParagraphs,
  descriptionIsLong,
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
}: {
  product: PublicProduct;
  buyFormId: string;
  descriptionParagraphs: string[];
  descriptionIsLong: boolean;
  quantity: number;
  onQuantityChange: (value: number) => void;
  variant: string;
  onVariantChange: (value: string) => void;
  variantError: boolean;
  added: boolean;
  needsSizeChoice: boolean;
  canBuy: boolean;
  sizeLabelCap: string;
  nextQuantity: number;
  capped: boolean;
  already: number;
  onAddToCart: () => void;
  onGoCheckout: () => void;
}) {
  return (
    <section
      className="store-hero store-rise elevate-1 rounded-[18px] border border-line px-4 py-4 sm:px-5"
      style={{ animationDelay: "90ms" }}
      aria-label="Información principal del producto"
    >
      <ProductBuyBoxIntro
        product={product}
        descriptionParagraphs={descriptionParagraphs}
        descriptionIsLong={descriptionIsLong}
      />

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
    </section>
  );
}