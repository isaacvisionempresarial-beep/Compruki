"use client";

import { sizeChoiceLabel, type SizeKind } from "@/lib/catalog";
import { freightInput } from "@/components/panel/order-panel-shared";
import type { LinesFormItemVariantProps } from "@/components/panel/order-panel-lines-form-item-variant-props";

export function LinesFormItemVariant({
  line,
  index,
  orderId,
  product,
  choiceEpoch,
  setLines,
}: LinesFormItemVariantProps) {
  const sizeKind = product.sizeKind as SizeKind;
  return (
    <label className="text-sm font-semibold" htmlFor={`talla-${orderId}-${index}`}>
      {sizeKind === "tamano" ? "Tamaño" : "Talla"}
      <select
        id={`talla-${orderId}-${index}`}
        title={sizeKind === "tamano" ? "Elegirlo no cambia el precio guardado de la línea." : "Elegirla no cambia el precio guardado de la línea."}
        key={`${choiceEpoch}:${line.sourceVariant}:${line.variant ?? ""}`}
        value={line.variant ?? ""}
        onChange={(event) =>
          setLines((current) =>
            current.map((item, position) =>
              position === index
                ? {
                    ...item,
                    variant: event.target.value,
                    sizeKind: event.target.value ? product.sizeKind ?? undefined : undefined,
                  }
                : item,
            ),
          )
        }
        className={freightInput}
      >
        {line.sourceVariant === "" || !product.variants.includes(line.variant ?? "") ? (
          <option value="">{sizeKind === "tamano" ? "Sin tamaño anotado" : "Sin talla anotada"}</option>
        ) : null}
        {product.variants.map((name) => (
          <option key={name} value={name}>
            {sizeChoiceLabel(product.sizeKind ?? undefined, name)}
          </option>
        ))}
      </select>
    </label>
  );
}