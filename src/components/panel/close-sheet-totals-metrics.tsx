import { CloseSheetTotalsMetricsExtra } from "@/components/panel/close-sheet-totals-metrics-extra";
import { CloseSheetTotalsMetricsRows } from "@/components/panel/close-sheet-totals-metrics-rows";
import type { CloseSheetTotalsMetricsProps } from "@/components/panel/close-sheet-totals-metrics-props";

export function CloseSheetTotalsMetrics({ summary }: CloseSheetTotalsMetricsProps) {
  return (
    <ul className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
      <CloseSheetTotalsMetricsRows summary={summary} />
      <CloseSheetTotalsMetricsExtra summary={summary} />
    </ul>
  );
}