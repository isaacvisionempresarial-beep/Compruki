"use client";

import { ProductBuyBoxForm } from "@/components/store/product-buy-box-form";
import { ProductBuyBoxTrust } from "@/components/store/product-buy-box-trust";
import type { ProductBuyBoxProps } from "@/components/store/product-buy-box-props";

export function ProductBuyBoxMain(props: Omit<ProductBuyBoxProps, "descriptionParagraphs" | "descriptionIsLong">) {
  return (
    <>
      <ProductBuyBoxForm {...props} />
      <ProductBuyBoxTrust />
    </>
  );
}
