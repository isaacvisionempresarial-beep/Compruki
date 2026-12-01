import { countLabel, OrderLinks, SummaryCard } from "@/components/panel/orders-screen-shared";
import { OrdersSummaryRealizedCard } from "@/components/panel/orders-summary-cards-realized";
import { formatCop } from "@/lib/format";
import { summarizeStoreOrders, type StoreOrder } from "@/lib/store-order";

export function OrdersSummaryCards({ spanOrders }: { spanOrders: StoreOrder[] }) {
  const summary = summarizeStoreOrders(spanOrders);

  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-3">
      <SummaryCard
        label="Registrados"
        value={formatCop(summary.registered.amount)}
        detail={`${countLabel(summary.registered.count)}. Total guardado.`}
        numbers={summary.registered.numbers}
      />
      <SummaryCard
        label="Confirmados"
        value={formatCop(summary.confirmed.amount)}
        detail={`${countLabel(summary.confirmed.count)}. Total guardado.`}
        numbers={summary.confirmed.numbers}
      />
      <SummaryCard
        label="Entregados"
        value={formatCop(summary.delivered.amount)}
        detail={`${countLabel(summary.delivered.count)}. Total guardado.`}
        numbers={summary.delivered.numbers}
      />
      <SummaryCard
        label="Cobrados"
        value={formatCop(summary.collected.amount)}
        detail={`${countLabel(summary.collected.count)}. Total guardado. No es la utilidad.`}
        numbers={summary.collected.numbers}
      />
      <SummaryCard
        label="Devueltos"
        value={formatCop(summary.returned.amount)}
        detail={`${countLabel(summary.returned.count)}. Total guardado. No entra a la utilidad.`}
        numbers={summary.returned.numbers}
      />
      <SummaryCard
        label="Margen estimado"
        value={formatCop(summary.estimatedMargin.amount)}
        detail="Solo ventas confirmadas, sin incidencia. No es el total guardado."
        numbers={summary.estimatedMargin.numbers}
        extra={
          summary.estimatedMargin.missingNumbers.length > 0 ? (
            <span className="text-xs leading-5 text-muted">
              No suman (sin costo): <OrderLinks numbers={summary.estimatedMargin.missingNumbers} lead=":" />
            </span>
          ) : null
        }
      />
      <OrdersSummaryRealizedCard summary={summary} />
    </dl>
  );
}
