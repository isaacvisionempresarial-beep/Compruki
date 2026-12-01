import { formatCop } from "@/lib/format";
import { CloseSheetMetric } from "@/components/panel/close-sheet-shared";
import { summarizeStoreOrders } from "@/lib/store-order";

type StoreOrderSummary = ReturnType<typeof summarizeStoreOrders>;

export function CloseSheetTotalsMetricsExtra({ summary }: { summary: StoreOrderSummary }) {
  return (
    <>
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
    </>
  );
}
