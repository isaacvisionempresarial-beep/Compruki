"use client";

import { parsePesos, type CatalogProduct } from "@/lib/catalog";
import { FichaDriftNotice, SkuCostApply } from "@/components/panel/catalog-shared";
import type { StoredSkuLine } from "@/lib/store-order";

export function ProductEditorPricingFieldsDrift({
  amounts,
  storedLines,
  product,
  costPreview,
  canManageCommerce,
}: {
  amounts: { price: string; cost: string; shipping: string; commissions: string };
  storedLines: StoredSkuLine[];
  product: CatalogProduct | null;
  costPreview: string;
  canManageCommerce: boolean;
}) {
  return (
    <>
      <FichaDriftNotice
        lines={storedLines}
        amounts={{
          price: parsePesos(amounts.price),
          cost: parsePesos(amounts.cost),
          shipping: parsePesos(amounts.shipping),
          commissions: parsePesos(amounts.commissions),
        }}
      />
      {product ? (
        <SkuCostApply
          product={product}
          lines={storedLines}
          amounts={amounts}
          costPreview={costPreview}
          canManageCommerce={canManageCommerce}
        />
      ) : null}
    </>
  );
}