import { OrderLinks, realizedDetail, SummaryCard } from "@/components/panel/orders-screen-shared";
import { formatCop } from "@/lib/format";
import { summarizeStoreOrders } from "@/lib/store-order";

type Summary = ReturnType<typeof summarizeStoreOrders>;

export function OrdersSummaryRealizedCard({ summary }: { summary: Summary }) {
  return (
    <SummaryCard
      label="Utilidad realizada"
      value={formatCop(summary.realized.amount)}
      detail={realizedDetail(summary)}
      numbers={summary.realized.numbers}
      extra={
        <span className="space-y-1 text-xs leading-5 text-muted">
          {summary.realized.missingNumbers.length > 0 ? (
            <span className="block">
              Cobrado sin costo: <OrderLinks numbers={summary.realized.missingNumbers} lead=":" />
            </span>
          ) : null}
          {summary.returnFreight > 0 ? (
            <span className="block">
              Flete devolución {formatCop(summary.returnFreight)}
              <OrderLinks numbers={summary.returnFreightNumbers} lead="de" />
            </span>
          ) : null}
          {summary.collectionCost > 0 ? (
            <span className="block">
              Recaudo real {formatCop(summary.collectionCost)}
              <OrderLinks numbers={summary.collectionCostNumbers} lead="de" />
            </span>
          ) : null}
        </span>
      }
    />
  );
}
