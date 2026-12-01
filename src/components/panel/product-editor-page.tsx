"use client";

import { useActionState } from "react";
import { ProductEditor, ProductDangerZone } from "@/components/panel/catalog-screen";
import { OpenProductQuestions } from "@/components/panel/open-product-questions";
import { ProductEditorPageAlerts } from "@/components/panel/product-editor-page-alerts";
import { ProductEditorPageBlocked } from "@/components/panel/product-editor-page-blocked";
import type { CatalogProduct } from "@/lib/catalog";
import type { StoredSkuLine } from "@/lib/store-order";
import { saveProductAction, type SaveProductState } from "@/server/catalog-actions";
import type { ProductQuestionRow } from "@/server/product-questions";

const initialState: SaveProductState = { error: null, productId: null, message: null };

export function ProductEditorPage({
  product,
  relatedOrderCount = 0,
  storedLines = [],
  costPreview = "",
  canManageCommerce = false,
  openQuestions = [],
}: {
  product: CatalogProduct | null;
  relatedOrderCount?: number;
  storedLines?: StoredSkuLine[];
  costPreview?: string;
  canManageCommerce?: boolean;
  openQuestions?: ProductQuestionRow[];
}) {
  const [state, formAction, pending] = useActionState(saveProductAction, initialState);
  if (!product && !canManageCommerce) return <ProductEditorPageBlocked />;

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <ProductEditorPageAlerts canManageCommerce={canManageCommerce} message={state.message} />
      {product ? <OpenProductQuestions items={openQuestions} canApproveCatalog={canManageCommerce} /> : null}
      <ProductEditor
        key={`${product?.id ?? "new"}-${product?.updatedAt ?? ""}`}
        product={product}
        formAction={formAction}
        pending={pending}
        error={state.error}
        storedLines={storedLines}
        costPreview={costPreview}
        canManageCommerce={canManageCommerce}
      />
      {product ? (
        <ProductDangerZone
          product={product}
          relatedOrderCount={relatedOrderCount}
          canManageCommerce={canManageCommerce}
        />
      ) : null}
    </div>
  );
}
