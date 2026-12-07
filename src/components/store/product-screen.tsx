"use client";

import { useId } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import { ProductScreenBody } from "@/components/store/product-screen-body";
import { ProductScreenHeader } from "@/components/store/product-screen-header";
import { useProductScreen } from "@/components/store/use-product-screen";

export function ProductScreen({
  product,
  fromCampaign = false,
  whatsapp,
  suggested = [],
  discountLabel = "",
}: {
  product: PublicProduct;
  fromCampaign?: boolean;
  whatsapp: string;
  suggested?: PublicProduct[];
  discountLabel?: string;
}) {
  const buyFormId = useId();
  const screen = useProductScreen(product, fromCampaign);
  return (
    <article>
      <ProductScreenHeader product={product} />
      <ProductScreenBody
        product={product}
        buyFormId={buyFormId}
        screen={screen}
        whatsapp={whatsapp}
        suggested={suggested}
        discountLabel={discountLabel}
      />
    </article>
  );
}
