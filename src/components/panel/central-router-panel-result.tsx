import { CentralRouterPanelResultBody } from "@/components/panel/central-router-panel-result-body";
import type { CentralRouterPanelResultProps } from "@/components/panel/central-router-panel-result-props";

export function CentralRouterPanelResult({ route }: CentralRouterPanelResultProps) {
  return (
    <div className="elevate-1 mt-3 space-y-3 rounded-[14px] border border-line bg-card px-4 py-3">
      <CentralRouterPanelResultBody route={route} />
    </div>
  );
}