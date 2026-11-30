"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { variantFits } from "@/lib/catalog";
import { useCart } from "@/components/store/cart-state";
import { orderTotal } from "@/lib/store-order";
import { CartHeroSection } from "@/components/store/cart-hero-section";
import { CartItemsSection } from "@/components/store/cart-items-section";
import { CartLayoutHeaders, CartSummarySection } from "@/components/store/cart-summary-section";
import { CartLoadingState } from "@/components/store/cart-screen-states";

export function CartScreen({
  products,
  buyerName = null,
}: {
  products: PublicProduct[];
  buyerName?: string | null;
}) {
  const cart = useCart();
  const rows = cart.lines.map((line) => {
    const product = products.find((item) => item.sku === line.sku) ?? null;
    return { line, product };
  });
  const payable = rows.filter((row) => row.product?.available && variantFits(row.product.variants, row.line.variant));
  const total = orderTotal(
    payable.map((row) => ({ unitPrice: row.product?.price ?? 0, quantity: row.line.quantity })),
  );
  const sizeGaps = rows.filter(
    ({ line, product }) =>
      Boolean(product?.available && product.variants.length > 0 && product.sizeKind && !variantFits(product.variants, line.variant)),
  );
  const sizeKinds = new Set(sizeGaps.map(({ product }) => product!.sizeKind));
  const canContinue = payable.length === rows.length && payable.length > 0;
  const blockedHint =
    sizeGaps.length > 0
      ? sizeKinds.size === 1 && sizeKinds.has("tamano")
        ? "Elige el tamaño para continuar. No cambia el precio ni registra pedido."
        : sizeKinds.size === 1 && sizeKinds.has("talla")
          ? "Elige la talla para continuar. No cambia el precio ni registra pedido."
          : "Elige la talla o el tamaño para continuar. No cambia el precio ni registra pedido."
      : "Quita lo que ya no se puede pedir para continuar. No entra en el total al recibir ni registra pedido.";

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