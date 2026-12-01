"use client";

import { useEffect, useRef } from "react";
import { ProductEditorHeader } from "@/components/panel/product-editor-header";
import { ProductEditorFormBody } from "@/components/panel/product-editor-form-body";
import type { ProductEditorProps } from "@/components/panel/product-editor-props";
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
}: ProductEditorProps) {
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
        <ProductEditorFormBody
          product={product}
          form={form}
          media={media}
          canManageCommerce={canManageCommerce}
          storedLines={storedLines}
          costPreview={costPreview}
          error={error}
          pending={pending}
        />
      </form>
    </div>
  );
}
