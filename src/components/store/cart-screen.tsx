"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { useCart } from "@/components/store/cart-state";
import { CartHeroSection } from "@/components/store/cart-hero-section";
import { CartItemsSection } from "@/components/store/cart-items-section";
import { CartLayoutHeaders, CartSummarySection } from "@/components/store/cart-summary-section";
import { CartLoadingState } from "@/components/store/cart-screen-states";
import { cartScreenDerived } from "@/components/store/cart-screen-derived";

export function CartScreen({
  products,
  buyerName = null,
}: {
  products: PublicProduct[];
  buyerName?: string | null;
}) {
  const cart = useCart();
  const { rows, payable, total, canContinue, blockedHint } = cartScreenDerived(products, cart.lines);

  if (!cart.ready) {
    return <CartLoadingState />;
  }

  return (
    <div>
      <CartHeroSection buyerName={buyerName} />

      <div className="store-rise mt-4" style={{ animationDelay: "110ms" }}>
        <CartLayoutHeaders />

        <div className="grid gap-3 lg:grid-cols-[minmax(15rem,17.5rem)_minmax(0,1fr)] lg:items-start">
          <CartSummarySection
            rowCount={rows.length}
            payableCount={payable.length}
            total={total}
            canContinue={canContinue}
            blockedHint={blockedHint}
            buyerName={buyerName}
          />

          <section aria-label="Productos en este carrito" className="min-w-0">
            <CartItemsSection
              rows={rows}
              onRemove={(sku, variant) => cart.remove(sku, variant)}
              onSetVariant={(sku, fromVariant, toVariant, sizeKind) =>
                cart.setVariant(sku, fromVariant, toVariant, sizeKind)
              }
              onSetQuantity={(sku, variant, amount) => cart.setQuantity(sku, variant, amount)}
            />
          </section>
        </div>
      </div>
    </div>
  );
}
