"use client";

import type { Dispatch, SetStateAction } from "react";
import { Field, inputClass } from "@/components/panel/product-editor-shared";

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
          <div className="mt-1 flex flex-wrap gap-3 text-[11px]">
            <label className="inline-flex items-center gap-1.5">
              <input
                type="radio"
                name="sizeKind"
                value="talla"
                checked={sizeKind === "talla"}
                onChange={() => setSizeKind("talla")}
              />
              Tallas
            </label>
            <label className="inline-flex items-center gap-1.5">
              <input
                type="radio"
                name="sizeKind"
                value="tamano"
                checked={sizeKind === "tamano"}
                onChange={() => setSizeKind("tamano")}
              />
              Tamaños
            </label>
          </div>
        ) : null}
      </div>
    </div>
  );
}