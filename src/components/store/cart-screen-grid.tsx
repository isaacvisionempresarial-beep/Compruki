"use client";
import { CartScreenGridItems } from "@/components/store/cart-screen-grid-items";
import { CartSummarySection } from "@/components/store/cart-summary-section";
import type { cartScreenDerived } from "@/components/store/cart-screen-derived";

type Props = ReturnType<typeof cartScreenDerived> & { buyerName: string | null };

export function CartScreenGrid({
  rows,
  payable,
  total,
  canContinue,
  blockedHint,
  shipmentCount,
  sameShipDiscount,
  buyerName,
}: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,24rem)] lg:items-start lg:gap-8">
      <CartScreenGridItems rows={rows} />
      <CartSummarySection
        rowCount={rows.length}
        payableCount={payable.length}
        total={total}
        canContinue={canContinue}
        blockedHint={blockedHint}
        buyerName={buyerName}
        shipmentCount={shipmentCount}
        sameShipDiscount={sameShipDiscount}
      />
    </div>
  );
}
