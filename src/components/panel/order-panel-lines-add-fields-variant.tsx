"use client";

import type { OrderableProduct } from "@/server/catalog-store";
import { freightInput } from "@/components/panel/order-panel-shared";

export function AddProductVariantField({
  orderId,
  chosen,
  variant,
  setVariant,
}: {
  orderId: string;
  chosen: OrderableProduct;
  variant: string;
  setVariant: (value: string) => void;
}) {
  if (chosen.variants.length === 0) return null;
  return (
    <label className="text-sm font-semibold" htmlFor={`variante-${orderId}`}>
      {chosen.sizeKind === "tamano" ? "Tamaño" : "Talla"}
      <select
        id={`variante-${orderId}`}
        title={chosen.sizeKind === "tamano" ? "Elegirlo no agrega el producto ni cobra." : "Elegirla no agrega el producto ni cobra."}
        value={variant}
        onChange={(event) => setVariant(event.target.value)}
        className={freightInput}
      >
        <option value="">{chosen.sizeKind === "tamano" ? "Elige el tamaño" : "Elige la talla"}</option>
        {chosen.variants.map((name) => (
          <option key={name} value={name}>
            {chosen.sizeKind === "tamano" ? `Tamaño ${name}` : `Talla ${name}`}
          </option>
        ))}
      </select>
      <span className="mt-1 block font-normal leading-5 text-muted">
        Sin esta elección no se agrega. El servidor también lo rechaza.
      </span>
    </label>
  );
}
