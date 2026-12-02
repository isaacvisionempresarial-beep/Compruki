"use client";

import { Field, inputClass } from "@/components/panel/product-editor-shared";
import { ProductEditorFieldsIdentityCoreSkuExtra } from "@/components/panel/product-editor-fields-identity-core-sku-extra";
import type { ProductEditorFieldsIdentityCoreSkuProps } from "@/components/panel/product-editor-fields-identity-core-sku-props";

export function ProductEditorFieldsIdentityCoreSku({ sku, setSku, externalRef, setExternalRef, category, setCategory, canManageCommerce }: ProductEditorFieldsIdentityCoreSkuProps) {
  return (
    <>
      <Field label="SKU" htmlFor="sku" hint={canManageCommerce ? undefined : "Solo propietario"}>
        <input id="sku" name="sku" required readOnly={!canManageCommerce} value={sku} autoCapitalize="characters" className={canManageCommerce ? inputClass : `${inputClass} bg-subtle`} onChange={(event) => setSku(event.target.value)} />
      </Field>
      <ProductEditorFieldsIdentityCoreSkuExtra externalRef={externalRef} setExternalRef={setExternalRef} category={category} setCategory={setCategory} />
    </>
  );
}
