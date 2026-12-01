import { formatCop } from "@/lib/format";
import { CloseSheetMetric, closeSheetOrderCountLabel } from "@/components/panel/close-sheet-shared";
import { summarizeStoreOrders } from "@/lib/store-order";

type StoreOrderSummary = ReturnType<typeof summarizeStoreOrders>;

export function CloseSheetTotalsMetrics({ summary }: { summary: StoreOrderSummary }) {
  return (
    <ul className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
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
      {summary.returnFreight > 0 ? (
        <CloseSheetMetric
          label="Flete devolución"
          amount={formatCop(summary.returnFreight)}
          numbers={summary.returnFreightNumbers}
          hint="Resta de la utilidad."
        />
      ) : null}
      {summary.collectionCost > 0 ? (
        <CloseSheetMetric
          label="Recaudo real"
          amount={formatCop(summary.collectionCost)}
          numbers={summary.collectionCostNumbers}
          hint="No es el total guardado."
        />
      ) : null}
    </ul>
  );
}
