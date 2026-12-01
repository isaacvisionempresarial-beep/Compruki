import { countLabel, SummaryCard } from "@/components/panel/orders-screen-shared";
import type { OrdersSummaryCardsSummary } from "@/components/panel/orders-summary-cards-summary";
import { formatCop } from "@/lib/format";

export function OrdersSummaryCardsRegistered({ summary }: { summary: OrdersSummaryCardsSummary }) {
  return (
    <>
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
    </>
  );
}