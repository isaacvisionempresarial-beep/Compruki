import { AgentsAnalystPanelIntro } from "@/components/panel/agents-analyst-panel-intro";
import { AgentsAnalystPanelDisabledNotice } from "@/components/panel/agents-analyst-panel-disabled-notice";
import { AgentsAnalystPanelForm } from "@/components/panel/agents-analyst-panel-form";
import { AgentsAnalystPanelOrders } from "@/components/panel/agents-analyst-panel-orders";
import { AgentsAnalystPanelReading } from "@/components/panel/agents-analyst-panel-reading";
import { AgentsAnalystPanelScenarios } from "@/components/panel/agents-analyst-panel-scenarios";
import type { AgentsAnalystPanelProps } from "@/components/panel/agents-analyst-panel-props";

export function AgentsAnalystPanel({ analyst, analystReading, marginSku, explorerQuery, explorerCategory, creatorSku, enabled, canApproveCatalog }: AgentsAnalystPanelProps) {
  return (
    <section className="mt-6" aria-labelledby="analista">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Margen</p>
      <h2 id="analista" className="mt-0.5 text-base font-bold">Analista de rentabilidad</h2>
      <AgentsAnalystPanelIntro canApproveCatalog={canApproveCatalog} />
      {!enabled ? <AgentsAnalystPanelDisabledNotice canApproveCatalog={canApproveCatalog} /> : null}
      <AgentsAnalystPanelForm marginSku={marginSku} explorerQuery={explorerQuery} explorerCategory={explorerCategory} creatorSku={creatorSku} enabled={enabled} />
      {analystReading ? <AgentsAnalystPanelReading analystReading={analystReading} /> : null}
      <AgentsAnalystPanelOrders analyst={analyst} canApproveCatalog={canApproveCatalog} />
      <AgentsAnalystPanelScenarios scenarios={analyst.scenarios} canApproveCatalog={canApproveCatalog} />
    </section>
  );
}