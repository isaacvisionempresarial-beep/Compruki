"use client";

import { ProductBuyBoxIntro } from "@/components/store/product-buy-box-intro";
import { ProductBuyBoxMain } from "@/components/store/product-buy-box-main";
import type { ProductBuyBoxProps } from "@/components/store/product-buy-box-props";

export function ProductBuyBox({
  product,
  descriptionParagraphs,
  descriptionIsLong,
  ...main
}: ProductBuyBoxProps) {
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
      <ProductBuyBoxMain product={product} {...main} />
    </section>
  );
}
