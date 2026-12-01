"use client";

import { useCart } from "@/components/store/cart-state";
import { CartItemsSection } from "@/components/store/cart-items-section";
import { CartSummarySection } from "@/components/store/cart-summary-section";
import type { cartScreenDerived } from "@/components/store/cart-screen-derived";

type Props = ReturnType<typeof cartScreenDerived> & { buyerName: string | null };

export function CartScreenGrid({ rows, payable, total, canContinue, blockedHint, buyerName }: Props) {
  const cart = useCart();
  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(15rem,17.5rem)_minmax(0,1fr)] lg:items-start">
      <CartSummarySection rowCount={rows.length} payableCount={payable.length} total={total} canContinue={canContinue} blockedHint={blockedHint} buyerName={buyerName} />
      <section aria-label="Productos en este carrito" className="min-w-0">
        <CartItemsSection rows={rows} onRemove={(sku, variant) => cart.remove(sku, variant)}
          onSetVariant={(sku, from, to, sizeKind) => cart.setVariant(sku, from, to, sizeKind)}
          onSetQuantity={(sku, variant, amount) => cart.setQuantity(sku, variant, amount)} />
      </section>
    </div>
  );
}
