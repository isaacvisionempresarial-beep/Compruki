"use client";

import type { PublicProduct } from "@/server/catalog-store";

export function CartItemRowInfoHold({
  payableLine,
  product,
}: {
  payableLine: boolean;
  product: PublicProduct | null;
}) {
  if (payableLine) return null;

  return (
    <p className="text-sm text-coral-strong">
      {product?.available && product.variants.length > 0
        ? product.sizeKind === "tamano"
          ? "Elige el tamaño para continuar."
          : "Elige la talla para continuar."
        : "Ya no se puede pedir. Quítalo para continuar."}
    </p>
  );
}
