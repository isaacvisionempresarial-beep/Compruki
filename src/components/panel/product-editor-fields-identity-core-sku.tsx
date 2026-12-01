"use client";

import { Field, inputClass } from "@/components/panel/product-editor-shared";
import type { ProductEditorFieldsIdentityCoreSkuProps } from "@/components/panel/product-editor-fields-identity-core-sku-props";

export function ProductEditorFieldsIdentityCoreSku({
  sku,
  setSku,
  externalRef,
  setExternalRef,
  category,
  setCategory,
  canManageCommerce,
}: ProductEditorFieldsIdentityCoreSkuProps) {
  return (
    <>
      <Field label="SKU" htmlFor="sku" hint={canManageCommerce ? undefined : "Solo propietario"}>
        <input
          id="sku"
          name="sku"
          required
          readOnly={!canManageCommerce}
          value={sku}
          autoCapitalize="characters"
          className={canManageCommerce ? inputClass : `${inputClass} bg-subtle`}
          onChange={(event) => setSku(event.target.value)}
        />
      </Field>
      <Field label="Categoría" htmlFor="category">
        <input
          id="category"
          name="category"
          value={category}
          maxLength={40}
          className={inputClass}
          onChange={(event) => setCategory(event.target.value)}
        />
      </Field>
      <Field label="Ref. proveedor" htmlFor="externalRef">
        <input
          id="externalRef"
          name="externalRef"
          value={externalRef}
          className={inputClass}
          onChange={(event) => setExternalRef(event.target.value)}
        />
      </Field>
    </>
  );
}