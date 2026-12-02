import { Stat } from "@/components/panel/agents-screen-shared";
import type { AgentCenterView } from "@/server/agent-gateway";

export function AgentsScreenStoreSummaryStats({ storeSummary }: { storeSummary: AgentCenterView["storeSummary"] }) {
  return (
    <dl className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <Stat label="Publicados" value={storeSummary.publishedProducts} />
      <Stat label="Disponibles" value={storeSummary.availableProducts} />
      <Stat label="Pedidos abiertos" value={storeSummary.openOrders} />
      <Stat label="Pendiente confirmación" value={storeSummary.pendingConfirmation} />
    </dl>
  );
}
