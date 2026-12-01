"use client";

import type { Dispatch, SetStateAction } from "react";
import { Field, inputClass } from "@/components/panel/product-editor-shared";
import { ProductEditorFieldsIdentityCoreSku } from "@/components/panel/product-editor-fields-identity-core-sku";

export function ProductEditorFieldsIdentityCore({
  title,
  setTitle,
  sku,
  setSku,
  externalRef,
  setExternalRef,
  category,
  setCategory,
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
  canManageCommerce: boolean;
}) {
  return (
    <>
      <div className="sm:col-span-2">
        <Field label="Nombre" htmlFor="title">
          <input
            id="title"
            name="title"
            required
            value={title}
            maxLength={120}
            className={inputClass}
            onChange={(event) => setTitle(event.target.value)}
          />
        </Field>
      </div>
      <ProductEditorFieldsIdentityCoreSku
        sku={sku}
        setSku={setSku}
        externalRef={externalRef}
        setExternalRef={setExternalRef}
        category={category}
        setCategory={setCategory}
        canManageCommerce={canManageCommerce}
      />
    </>
  );
}
