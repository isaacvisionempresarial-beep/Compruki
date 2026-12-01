import type { AgentsAnalystPanelScenariosProps } from "@/components/panel/agents-analyst-panel-scenarios-props";
import { AgentsAnalystPanelScenariosBody } from "@/components/panel/agents-analyst-panel-scenarios-body";

export function AgentsAnalystPanelScenarios({
  scenarios,
  canApproveCatalog,
}: AgentsAnalystPanelScenariosProps) {
  return (
    <>
      <p className="mt-3 text-xs leading-5 text-muted">
        −10 % y +10 % leen el precio de la ficha. Calcular no lo guarda
        {canApproveCatalog ? "." : ". El precio lo guarda el propietario."} El precio y el margen de la tabla son de
        la ficha. No son un pedido ni dinero cobrado.
      </p>
      <AgentsAnalystPanelScenariosBody scenarios={scenarios} />
    </>
  );
}