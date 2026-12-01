import { countLabel, SummaryCard } from "@/components/panel/orders-screen-shared";
import type { OrdersSummaryCardsSummary } from "@/components/panel/orders-summary-cards-summary";
import { formatCop } from "@/lib/format";

const CARDS = [
  ["Registrados", "registered", ""],
  ["Confirmados", "confirmed", ""],
  ["Entregados", "delivered", ""],
  ["Cobrados", "collected", " No es la utilidad."],
  ["Devueltos", "returned", " No entra a la utilidad."],
] as const;

export function OrdersSummaryCardsRegistered({ summary }: { summary: OrdersSummaryCardsSummary }) {
  return (
    <>
      {CARDS.map(([label, key, note]) => (
        <SummaryCard
          key={key}
          label={label}
          value={formatCop(summary[key].amount)}
          detail={`${countLabel(summary[key].count)}. Total guardado.${note}`}
          numbers={summary[key].numbers}
        />
      ))}
    </>
  );
}
