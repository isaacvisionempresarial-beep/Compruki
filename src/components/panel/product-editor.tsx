"use client";

import { useEffect, useRef } from "react";
import { type CatalogProduct } from "@/lib/catalog";
import { type StoredSkuLine } from "@/lib/store-order";
import { ProductEditorHeader } from "@/components/panel/product-editor-header";
import { ProductEditorHistory } from "@/components/panel/product-editor-history";
import { ProductEditorMediaSection } from "@/components/panel/product-editor-media";
import { ProductEditorPricingFields } from "@/components/panel/product-editor-pricing-fields";
import { ProductEditorProductFields } from "@/components/panel/product-editor-product-fields";
import { useProductEditorForm } from "@/components/panel/use-product-editor-form";
import { useProductEditorMedia } from "@/components/panel/use-product-editor-media";

export { ProductDangerZone } from "@/components/panel/product-danger-zone";

export function ProductEditor({
  product,
  formAction,
  pending,
  error,
  storedLines = [],
  costPreview = "",
  canManageCommerce = false,
}: {
  product: CatalogProduct | null;
  formAction: (formData: FormData) => void;
  pending: boolean;
  error: string | null;
  storedLines?: StoredSkuLine[];
  costPreview?: string;
  canManageCommerce?: boolean;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    panelRef.current?.scrollIntoView({ block: "start" });
  }, []);

  const media = useProductEditorMedia(product);
  const form = useProductEditorForm(product, media);

  return (
    <div ref={panelRef} className="scroll-mt-16">
      <ProductEditorHeader product={product} published={form.published} unavailable={form.unavailable} margin={form.margin} />

      <form action={formAction} className="mt-3 space-y-2.5">
        {product ? <input type="hidden" name="id" value={product.id} /> : null}
        {product ? <input type="hidden" name="previousSku" value={product.sku} /> : null}

        <ProductEditorProductFields
          title={form.title}
          setTitle={form.setTitle}
          description={form.description}
          setDescription={form.setDescription}
          highlights={form.highlights}
          setHighlights={form.setHighlights}
          answers={form.answers}
          setAnswers={form.setAnswers}
          sku={form.sku}
          setSku={form.setSku}
          externalRef={form.externalRef}
          setExternalRef={form.setExternalRef}
          category={form.category}
          setCategory={form.setCategory}
          variantsText={form.variantsText}
          setVariantsText={form.setVariantsText}
          sizeKind={form.sizeKind}
          setSizeKind={form.setSizeKind}
          canManageCommerce={canManageCommerce}
        />

        <ProductEditorPricingFields
          amounts={form.amounts}
          setAmounts={form.setAmounts}
          margin={form.margin}
          published={form.published}
          setPublished={form.setPublished}
          unavailable={form.unavailable}
          setUnavailable={form.setUnavailable}
          canManageCommerce={canManageCommerce}
          storedLines={storedLines}
          product={product}
          costPreview={costPreview}
        />

        <ProductEditorMediaSection product={product} media={media} />

        {error ? (
          <p role="alert" className="rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
            {error}
          </p>
        ) : null}

        {product ? <ProductEditorHistory product={product} /> : null}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={pending || !form.canSave}
            className={`inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-on-dark hover:bg-primary-soft sm:min-w-48 ${
              pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
            }`}
          >
            {pending ? "Guardando…" : "Guardar producto"}
          </button>
          {!form.canSave && !pending ? (
            <span className="text-[11px] text-muted">
              {!form.fieldsReady ? "Completa nombre, SKU y cifras." : "Sin cambios."}
            </span>
          ) : null}
        </div>
      </form>
    </div>
  );
}