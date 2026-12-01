import { OrderLinks, SummaryCard } from "@/components/panel/orders-screen-shared";
import type { OrdersSummaryCardsSummary } from "@/components/panel/orders-summary-cards-summary";
import { formatCop } from "@/lib/format";

export function OrdersSummaryCardsEstimated({ summary }: { summary: OrdersSummaryCardsSummary }) {
  return (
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
  );
}