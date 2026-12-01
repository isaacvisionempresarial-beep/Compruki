"use client";

import type { Dispatch, SetStateAction } from "react";
import { Field, inputClass } from "@/components/panel/product-editor-shared";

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