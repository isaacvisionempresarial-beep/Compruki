"use client";

import { CartScreenGridItems } from "@/components/store/cart-screen-grid-items";
import { CartSummarySection } from "@/components/store/cart-summary-section";
import type { cartScreenDerived } from "@/components/store/cart-screen-derived";

type Props = ReturnType<typeof cartScreenDerived> & { buyerName: string | null };

export function CartScreenGrid({ rows, payable, total, canContinue, blockedHint, buyerName }: Props) {
  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(15rem,17.5rem)_minmax(0,1fr)] lg:items-start">
      <CartSummarySection rowCount={rows.length} payableCount={payable.length} total={total} canContinue={canContinue} blockedHint={blockedHint} buyerName={buyerName} />
      <CartScreenGridItems rows={rows} />
    </div>
  );
}
