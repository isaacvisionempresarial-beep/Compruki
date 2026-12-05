import { CartSummarySectionBody } from "@/components/store/cart-summary-section-body";
import { CartSummarySectionHeader } from "@/components/store/cart-summary-section-header";

export function CartSummarySection({
  rowCount,
  payableCount,
  total,
  canContinue,
  blockedHint,
  buyerName,
  shipmentCount = 1,
}: {
  rowCount: number;
  payableCount: number;
  total: number;
  canContinue: boolean;
  blockedHint: string;
  buyerName?: string | null;
  shipmentCount?: number;
}) {
  return (
    <aside
      className="overflow-hidden rounded-[24px] border border-line bg-card lg:sticky lg:top-28"
      aria-label="Resumen de lo que llevas"
    >
      <CartSummarySectionHeader
        rowCount={rowCount}
        payableCount={payableCount}
        total={total}
        shipmentCount={shipmentCount}
      />
      <CartSummarySectionBody
        rowCount={rowCount}
        canContinue={canContinue}
        blockedHint={blockedHint}
        buyerName={buyerName}
      />
    </aside>
  );
}
