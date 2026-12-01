import { formatCop } from "@/lib/format";
import { CloseSheetMetric, closeSheetOrderCountLabel } from "@/components/panel/close-sheet-shared";
import type { StoreOrderSummary } from "@/components/panel/close-sheet-totals-metrics-props";

export function CloseSheetTotalsMetricsRowsPrimary({ summary }: { summary: StoreOrderSummary }) {
  const rows = [
    ["Registrados", summary.registered, "Total guardado. Sin cancelados ni devueltos."], ["Confirmados", summary.confirmed, "Ya confirmados. No es dinero cobrado."],
    ["Entregados", summary.delivered, "Estado entregado. No es dinero cobrado."], ["Cobrados", summary.collected, "Marcados como cobrados. No es un cobro de este sitio."],
  ] as const;
  return (
    <>
      {rows.map(([label, row, hint]) => <CloseSheetMetric key={label} label={label} amount={formatCop(row.amount)} count={closeSheetOrderCountLabel(row.count)} numbers={row.numbers} hint={hint} />)}
    </>
  );
}
