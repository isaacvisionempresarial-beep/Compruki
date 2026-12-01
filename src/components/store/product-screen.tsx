"use client";

import { useId } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import { ProductScreenBody } from "@/components/store/product-screen-body";
import { ProductScreenHeader } from "@/components/store/product-screen-header";
import { useProductScreen } from "@/components/store/use-product-screen";

export function ProductScreen({ product, fromCampaign = false }: { product: PublicProduct; fromCampaign?: boolean }) {
  const buyFormId = useId(), screen = useProductScreen(product, fromCampaign);

  return (
    <article>
      <ProductScreenHeader product={product} />
      <ProductScreenBody product={product} buyFormId={buyFormId} screen={screen} />
    </article>
  );
}
