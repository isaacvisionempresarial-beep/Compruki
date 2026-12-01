"use client";

import { ProductEditorPricingAmounts } from "@/components/panel/product-editor-pricing-amounts";
import { ProductEditorPricingFieldsDrift } from "@/components/panel/product-editor-pricing-fields-drift";
import { ProductEditorPricingPublish } from "@/components/panel/product-editor-pricing-publish";
import type { ProductEditorPricingFieldsProps } from "@/components/panel/product-editor-pricing-fields-props";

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
}: ProductEditorPricingFieldsProps) {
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
      <ProductEditorPricingFieldsDrift
        amounts={amounts}
        storedLines={storedLines}
        product={product}
        costPreview={costPreview}
        canManageCommerce={canManageCommerce}
      />
    </div>
  );
}