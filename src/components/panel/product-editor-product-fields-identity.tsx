"use client";

import { ProductEditorFieldsIdentityCore } from "@/components/panel/product-editor-fields-identity-core";
import { ProductEditorFieldsVariants } from "@/components/panel/product-editor-fields-variants";
import type { ProductEditorProductFieldsIdentityProps } from "@/components/panel/product-editor-product-fields-identity-props";

export function ProductEditorProductFieldsIdentity({
  title,
  setTitle,
  sku,
  setSku,
  externalRef,
  setExternalRef,
  category,
  setCategory,
  variantsText,
  setVariantsText,
  sizeKind,
  setSizeKind,
  canManageCommerce,
}: ProductEditorProductFieldsIdentityProps) {
  return (
    <div className="mt-1.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
      <ProductEditorFieldsIdentityCore
        title={title}
        setTitle={setTitle}
        sku={sku}
        setSku={setSku}
        externalRef={externalRef}
        setExternalRef={setExternalRef}
        category={category}
        setCategory={setCategory}
        canManageCommerce={canManageCommerce}
      />
      <ProductEditorFieldsVariants
        variantsText={variantsText}
        setVariantsText={setVariantsText}
        sizeKind={sizeKind}
        setSizeKind={setSizeKind}
      />
    </div>
  );
}