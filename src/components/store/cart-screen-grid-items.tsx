"use client";

import { useCart } from "@/components/store/cart-state";
import { CartItemsSection } from "@/components/store/cart-items-section";
import type { cartScreenDerived } from "@/components/store/cart-screen-derived";

export function CartScreenGridItems({ rows }: { rows: ReturnType<typeof cartScreenDerived>["rows"] }) {
  const cart = useCart();
  return (
    <section aria-label="Productos en este carrito" className="min-w-0">
      <CartItemsSection rows={rows} onRemove={(sku, variant) => cart.remove(sku, variant)}
        onSetVariant={(sku, from, to, sizeKind) => cart.setVariant(sku, from, to, sizeKind)}
        onSetQuantity={(sku, variant, amount) => cart.setQuantity(sku, variant, amount)} />
    </section>
  );
}
