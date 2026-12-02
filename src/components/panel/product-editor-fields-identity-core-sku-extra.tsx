"use client";

import { Field, inputClass } from "@/components/panel/product-editor-shared";
import type { ProductEditorFieldsIdentityCoreSkuProps as Props } from "@/components/panel/product-editor-fields-identity-core-sku-props";

export function ProductEditorFieldsIdentityCoreSkuExtra({ externalRef, setExternalRef, category, setCategory }: Pick<Props, "externalRef" | "setExternalRef" | "category" | "setCategory">) {
  return (
    <>
      <Field label="Categoría" htmlFor="category"><input id="category" name="category" value={category} maxLength={40} className={inputClass} onChange={(event) => setCategory(event.target.value)} /></Field>
      <Field label="Ref. proveedor" htmlFor="externalRef"><input id="externalRef" name="externalRef" value={externalRef} className={inputClass} onChange={(event) => setExternalRef(event.target.value)} /></Field>
    </>
  );
}
