"use client";

import type { Dispatch, SetStateAction } from "react";
import { Field, inputClass } from "@/components/panel/product-editor-shared";

export function ProductEditorFieldsIdentityCoreExtra({
  externalRef,
  setExternalRef,
  category,
  setCategory,
}: {
  externalRef: string;
  setExternalRef: Dispatch<SetStateAction<string>>;
  category: string;
  setCategory: Dispatch<SetStateAction<string>>;
}) {
  return (
    <>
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
