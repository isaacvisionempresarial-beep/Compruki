import { formatCop } from "@/lib/format";
import { CloseSheetMetric, closeSheetOrderCountLabel } from "@/components/panel/close-sheet-shared";
import type { StoreOrderSummary } from "@/components/panel/close-sheet-totals-metrics-props";

export function CloseSheetTotalsMetricsRowsPrimary({ summary }: { summary: StoreOrderSummary }) {
  return (
    <>
      <CloseSheetMetric
        label="Registrados"
        amount={formatCop(summary.registered.amount)}
        count={closeSheetOrderCountLabel(summary.registered.count)}
        numbers={summary.registered.numbers}
        hint="Total guardado. Sin cancelados ni devueltos."
      />
      <CloseSheetMetric
        label="Confirmados"
        amount={formatCop(summary.confirmed.amount)}
        count={closeSheetOrderCountLabel(summary.confirmed.count)}
        numbers={summary.confirmed.numbers}
        hint="Ya confirmados. No es dinero cobrado."
      />
      <CloseSheetMetric
        label="Entregados"
        amount={formatCop(summary.delivered.amount)}
        count={closeSheetOrderCountLabel(summary.delivered.count)}
        numbers={summary.delivered.numbers}
        hint="Estado entregado. No es dinero cobrado."
      />
      <CloseSheetMetric
        label="Cobrados"
        amount={formatCop(summary.collected.amount)}
        count={closeSheetOrderCountLabel(summary.collected.count)}
        numbers={summary.collected.numbers}
        hint="Marcados como cobrados. No es un cobro de este sitio."
      />
    </>
  );
}