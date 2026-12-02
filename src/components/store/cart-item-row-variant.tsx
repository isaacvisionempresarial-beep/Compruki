"use client";
import { CartItemRowVariantSelect, type CartItemRowVariantProps as Props } from "@/components/store/cart-item-row-variant-select";
export function CartItemRowVariant({ line, product, onSetVariant }: Props) {
  if (!product.available || product.variants.length === 0 || !product.sizeKind) return null;
  return (
    <label className="block text-xs font-semibold">{product.sizeKind === "tamano" ? "Tamaño" : "Talla"}
      <CartItemRowVariantSelect line={line} product={product} onSetVariant={onSetVariant} />
    </label>
  );
}
