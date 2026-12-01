"use client";

import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { sizeChoiceLabel, type SizeKind } from "@/lib/catalog";

export function CartItemRowVariant({
  line,
  product,
  onSetVariant,
}: {
  line: CartLine;
  product: PublicProduct;
  onSetVariant: (sku: string, fromVariant: string, toVariant: string, sizeKind?: SizeKind) => void;
}) {
  if (!product.available || product.variants.length === 0 || !product.sizeKind) return null;

  return (
    <label className="block text-xs font-semibold">
      {product.sizeKind === "tamano" ? "Tamaño" : "Talla"}
      <select
        value={product.variants.includes(line.variant) ? line.variant : ""}
        title={
          product.sizeKind === "tamano"
            ? "Elegirlo no cambia el precio ni registra pedido."
            : "Elegirla no cambia el precio ni registra pedido."
        }
        onChange={(event) =>
          onSetVariant(line.sku, line.variant, event.target.value, product.sizeKind ?? undefined)
        }
        className="mt-1 h-8 w-full max-w-[13rem] rounded-[8px] border border-line bg-canvas px-2 text-sm font-semibold"
      >
        {product.variants.includes(line.variant) ? null : (
          <option value="">{product.sizeKind === "tamano" ? "Elige el tamaño" : "Elige la talla"}</option>
        )}
        {product.variants.map((name) => (
          <option key={name} value={name}>
            {sizeChoiceLabel(product.sizeKind ?? undefined, name)}
          </option>
        ))}
      </select>
    </label>
  );
}
