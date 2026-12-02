import { MoneyStat, Stat } from "@/components/panel/agents-screen-shared";
import type { AnalystToolkit } from "@/server/agent-tools";

export function AgentsAnalystPanelOrdersStats({ analyst }: { analyst: AnalystToolkit }) {
  return (
    <dl className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <MoneyStat label="Total de líneas" value={analyst.orders.revenue} />
      <MoneyStat label="Margen estimado" value={analyst.orders.estimatedMargin} />
      <Stat label="Pedidos" value={analyst.orders.orderCount} />
      <Stat label="Líneas sin costo" value={analyst.orders.missingCostLines} />
    </dl>
  );
}
