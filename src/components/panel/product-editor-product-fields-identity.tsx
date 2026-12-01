"use client";

import type { Dispatch, SetStateAction } from "react";
import { ProductEditorFieldsIdentityCore } from "@/components/panel/product-editor-fields-identity-core";
import { ProductEditorFieldsVariants } from "@/components/panel/product-editor-fields-variants";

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
}: {
  title: string;
  setTitle: Dispatch<SetStateAction<string>>;
  sku: string;
  setSku: Dispatch<SetStateAction<string>>;
  externalRef: string;
  setExternalRef: Dispatch<SetStateAction<string>>;
  category: string;
  setCategory: Dispatch<SetStateAction<string>>;
  variantsText: string;
  setVariantsText: Dispatch<SetStateAction<string>>;
  sizeKind: string;
  setSizeKind: Dispatch<SetStateAction<string>>;
  canManageCommerce: boolean;
}) {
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