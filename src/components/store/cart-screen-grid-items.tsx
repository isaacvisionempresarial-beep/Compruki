"use client";

import { useCart } from "@/components/store/cart-state";
import { CartItemsSection } from "@/components/store/cart-items-section";
import type { cartScreenDerived } from "@/components/store/cart-screen-derived";
import { CART_QTY_HARD_MAX } from "@/lib/catalog-stock";

export function CartScreenGridItems({
  rows,
}: {
  rows: ReturnType<typeof cartScreenDerived>["rows"];
}) {
  const cart = useCart();
  return (
    <section aria-label="Productos en este carrito" className="min-w-0">
      <CartItemsSection
        rows={rows}
        onRemove={(sku, variant) => cart.remove(sku, variant)}
        onSetVariant={(sku, from, to, sizeKind) => {
          const product = rows.find((row) => row.line.sku === sku)?.product;
          const maxQty = product?.maxOrderQty ?? CART_QTY_HARD_MAX;
          cart.setVariant(sku, from, to, sizeKind, maxQty);
        }}
        onSetQuantity={(sku, variant, amount, maxQty) =>
          cart.setQuantity(sku, variant, amount, maxQty ?? CART_QTY_HARD_MAX)
        }
      />
    </section>
  );
}
