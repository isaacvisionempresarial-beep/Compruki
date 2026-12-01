import { formatCop } from "@/lib/format";
import { CloseSheetMetric, closeSheetOrderCountLabel } from "@/components/panel/close-sheet-shared";
import { CloseSheetTotalsMetricsRowsPrimary } from "@/components/panel/close-sheet-totals-metrics-rows-primary";
import type { StoreOrderSummary } from "@/components/panel/close-sheet-totals-metrics-props";

export function CloseSheetTotalsMetricsRows({ summary }: { summary: StoreOrderSummary }) {
  return (
    <>
      <CloseSheetTotalsMetricsRowsPrimary summary={summary} />
      <CloseSheetMetric
        label="Margen estimado"
        amount={formatCop(summary.estimatedMargin.amount)}
        numbers={summary.estimatedMargin.numbers}
        hint="De confirmados. No es utilidad realizada."
      />
      <CloseSheetMetric
        label="Utilidad realizada"
        amount={formatCop(summary.realized.amount)}
        numbers={summary.realized.numbers}
        hint="Entregados y cobrados. No es el total guardado."
      />
      <CloseSheetMetric
        label="Devueltos"
        amount={formatCop(summary.returned.amount)}
        count={closeSheetOrderCountLabel(summary.returned.count)}
        numbers={summary.returned.numbers}
        hint="No entra a la utilidad."
      />
    </>
  );
}