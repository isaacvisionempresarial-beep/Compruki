"use client";

import { useActionState } from "react";
import { ProductEditor, ProductDangerZone } from "@/components/panel/catalog-screen";
import { OpenProductQuestions } from "@/components/panel/open-product-questions";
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

  if (!product && !canManageCommerce) {
    return <ProductEditorPageBlocked />;
  }

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      {!canManageCommerce ? (
        <div className="elevate-1 mb-3 rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Permiso</p>
          <p className="mt-0.5 text-sm text-muted">
            Solo el propietario cambia precio, publicación y SKU. Puedes editar textos, fotos y disponibilidad.
          </p>
        </div>
      ) : null}
      {state.message ? (
        <p role="status" className="mb-3 rounded-[14px] bg-accent-tint px-3 py-2 text-sm font-medium text-accent-strong">
          {state.message}
        </p>
      ) : null}
      {product ? (
        <OpenProductQuestions items={openQuestions} canApproveCatalog={canManageCommerce} />
      ) : null}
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
