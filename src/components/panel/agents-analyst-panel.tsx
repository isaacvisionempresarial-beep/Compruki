import Link from "next/link";
import { AgentsAnalystPanelForm } from "@/components/panel/agents-analyst-panel-form";
import { AgentsAnalystPanelOrders } from "@/components/panel/agents-analyst-panel-orders";
import { AgentsAnalystPanelReading } from "@/components/panel/agents-analyst-panel-reading";
import { AgentsAnalystPanelScenarios } from "@/components/panel/agents-analyst-panel-scenarios";
import type { AnalystReading, AnalystToolkit } from "@/server/agent-tools";

export function AgentsAnalystPanel({
  analyst,
  analystReading,
  marginSku,
  explorerQuery,
  explorerCategory,
  creatorSku,
  enabled,
  canApproveCatalog,
}: {
  analyst: AnalystToolkit;
  analystReading: AnalystReading | null;
  marginSku: string;
  explorerQuery: string;
  explorerCategory: string;
  creatorSku: string;
  enabled: boolean;
  canApproveCatalog: boolean;
}) {
  return (
    <section className="mt-6" aria-labelledby="analista">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Margen</p>
      <h2 id="analista" className="mt-0.5 text-base font-bold">
        Analista de rentabilidad
      </h2>
      <p className="mt-1 text-sm text-muted">
        AG-04: cifras locales siempre; si OpenAI responde, añade una lectura corta. También en{" "}
        <Link href="/panel/rentabilidad" className="font-semibold text-accent-strong">
          Rentabilidad
        </Link>
        . «Calcular» solo lee y deja corrida auditable: no cambia el precio
        {canApproveCatalog ? "" : " (lo guarda el propietario)"} ni el costo del pedido. No es utilidad realizada.
      </p>
      {!enabled ? (
        <p role="status" className="mt-2 text-sm font-medium text-coral">
          {canApproveCatalog
            ? "AG-04 está apagado. Actívalo en Presupuesto y activación."
            : "AG-04 está apagado. Lo enciende el propietario en Presupuesto y activación."}
        </p>
      ) : null}

      <AgentsAnalystPanelForm
        marginSku={marginSku}
        explorerQuery={explorerQuery}
        explorerCategory={explorerCategory}
        creatorSku={creatorSku}
        enabled={enabled}
      />

      {analystReading ? <AgentsAnalystPanelReading analystReading={analystReading} /> : null}

      <AgentsAnalystPanelOrders analyst={analyst} canApproveCatalog={canApproveCatalog} />

      <AgentsAnalystPanelScenarios scenarios={analyst.scenarios} canApproveCatalog={canApproveCatalog} />
    </section>
  );
}