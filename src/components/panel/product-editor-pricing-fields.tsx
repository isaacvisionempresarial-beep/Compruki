"use client";

import type { Dispatch, SetStateAction } from "react";
import { parsePesos, type CatalogProduct } from "@/lib/catalog";
import { type StoredSkuLine } from "@/lib/store-order";
import { FichaDriftNotice, SkuCostApply } from "@/components/panel/catalog-shared";
import { ProductEditorPricingAmounts } from "@/components/panel/product-editor-pricing-amounts";
import { ProductEditorPricingPublish } from "@/components/panel/product-editor-pricing-publish";

export function ProductEditorPricingFields({
  amounts,
  setAmounts,
  margin,
  published,
  setPublished,
  unavailable,
  setUnavailable,
  canManageCommerce,
  storedLines,
  product,
  costPreview,
}: {
  amounts: { price: string; cost: string; shipping: string; commissions: string };
  setAmounts: Dispatch<SetStateAction<{ price: string; cost: string; shipping: string; commissions: string }>>;
  margin: number | null;
  published: boolean;
  setPublished: Dispatch<SetStateAction<boolean>>;
  unavailable: boolean;
  setUnavailable: Dispatch<SetStateAction<boolean>>;
  canManageCommerce: boolean;
  storedLines: StoredSkuLine[];
  product: CatalogProduct | null;
  costPreview: string;
}) {
  return (
    <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2.5">
      <ProductEditorPricingAmounts
        amounts={amounts}
        setAmounts={setAmounts}
        margin={margin}
        canManageCommerce={canManageCommerce}
      />
      <ProductEditorPricingPublish
        published={published}
        setPublished={setPublished}
        unavailable={unavailable}
        setUnavailable={setUnavailable}
        canManageCommerce={canManageCommerce}
      />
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
    </div>
  );
}