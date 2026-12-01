import { MoneyStat, Stat } from "@/components/panel/agents-screen-shared";
import type { AnalystToolkit } from "@/server/agent-tools";

export function AgentsAnalystPanelOrders({
  analyst,
  canApproveCatalog,
}: {
  analyst: AnalystToolkit;
  canApproveCatalog: boolean;
}) {
  return (
    <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Acumulado</p>
      <h3 className="mt-0.5 text-sm font-semibold">Pedidos acumulados</h3>
      <p className="mt-1 text-xs leading-5 text-muted">
        El total de líneas suma lo guardado en cada línea, de todos los pedidos. No es dinero cobrado. El margen
        estimado no es utilidad realizada.
      </p>
      <dl className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <MoneyStat label="Total de líneas" value={analyst.orders.revenue} />
        <MoneyStat label="Margen estimado" value={analyst.orders.estimatedMargin} />
        <Stat label="Pedidos" value={analyst.orders.orderCount} />
        <Stat label="Líneas sin costo" value={analyst.orders.missingCostLines} />
      </dl>
      {!canApproveCatalog && analyst.orders.missingCostLines > 0 ? (
        <p className="mt-2 text-xs leading-5 text-muted">Esas líneas las copia el propietario desde la ficha.</p>
      ) : null}
    </div>
  );
}