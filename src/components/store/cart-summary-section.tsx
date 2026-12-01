export { CartLayoutHeaders } from "@/components/store/cart-summary-layout-headers";
import { CartSummarySectionBody } from "@/components/store/cart-summary-section-body";
import { CartSummarySectionHeader } from "@/components/store/cart-summary-section-header";
export function CartSummarySection({ rowCount, payableCount, total, canContinue, blockedHint, buyerName }: { rowCount: number; payableCount: number; total: number; canContinue: boolean; blockedHint: string; buyerName?: string | null; }) {
  return (
    <aside className="elevate-1 overflow-hidden rounded-[18px] border border-line bg-card lg:sticky lg:top-20" aria-label="Resumen de lo que llevas">
      <CartSummarySectionHeader rowCount={rowCount} payableCount={payableCount} total={total} />
      <CartSummarySectionBody rowCount={rowCount} canContinue={canContinue} blockedHint={blockedHint} buyerName={buyerName} />
    </aside>
  );
}
