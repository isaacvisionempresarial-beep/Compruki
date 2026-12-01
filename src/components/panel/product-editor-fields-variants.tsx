"use client";

import type { Dispatch, SetStateAction } from "react";
import { Field, inputClass } from "@/components/panel/product-editor-shared";
import { ProductEditorFieldsVariantsSizeKind } from "@/components/panel/product-editor-fields-variants-size-kind";

export function ProductEditorFieldsVariants({
  variantsText,
  setVariantsText,
  sizeKind,
  setSizeKind,
}: {
  variantsText: string;
  setVariantsText: Dispatch<SetStateAction<string>>;
  sizeKind: string;
  setSizeKind: Dispatch<SetStateAction<string>>;
}) {
  return (
    <div className="sm:col-span-2 lg:col-span-3">
      <Field label="Tallas o tamaños" htmlFor="variants" hint="Opcional · una por línea">
        <input
          id="variants"
          name="variants"
          value={variantsText.replace(/\n/g, ", ")}
          className={inputClass}
          placeholder="S, M, L…"
          onChange={(event) =>
            setVariantsText(
              event.target.value
                .split(",")
                .map((part) => part.trim())
                .filter(Boolean)
                .join("\n"),
            )
          }
        />
      </Field>
      {variantsText.trim() ? (
        <ProductEditorFieldsVariantsSizeKind sizeKind={sizeKind} setSizeKind={setSizeKind} />
      ) : null}
    </div>
  );
}