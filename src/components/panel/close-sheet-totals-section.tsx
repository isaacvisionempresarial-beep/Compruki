import { CloseSheetTotalsMetrics } from "@/components/panel/close-sheet-totals-metrics";
import { summarizeStoreOrders } from "@/lib/store-order";

type StoreOrderSummary = ReturnType<typeof summarizeStoreOrders>;

export function CloseSheetTotalsSection({ summary }: { summary: StoreOrderSummary }) {
  return (
    <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Totales</p>
      <CloseSheetTotalsMetrics summary={summary} />
      {summary.estimatedMargin.missingNumbers.length > 0 ? (
        <p className="mt-2 text-xs leading-5 text-warning">
          Sin costo (no entran al margen): {summary.estimatedMargin.missingNumbers.join(", ")}
        </p>
      ) : null}
      {summary.realized.missingNumbers.length > 0 ? (
        <p className="mt-1 text-xs leading-5 text-warning">
          Cobrado sin costo (no entran a utilidad): {summary.realized.missingNumbers.join(", ")}
        </p>
      ) : null}
    </div>
  );
}
