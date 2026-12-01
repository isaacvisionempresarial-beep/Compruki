import { CentralRouterPanel } from "@/components/panel/central-router-panel";
import { PendingApprovalsPanel } from "@/components/panel/pending-approvals-panel";
import type { AgentCenterView } from "@/server/agent-gateway";
import type { CentralRouteResult } from "@/server/agent-central";

export function AgentsScreenAttention({
  view,
  central,
  ag01,
  canApproveCatalog,
}: {
  view: AgentCenterView;
  central: { route: CentralRouteResult | null; defaultIntent: string };
  ag01: boolean;
  canApproveCatalog: boolean;
}) {
  return (
    <>
      <p className="mt-6 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Atención</p>

      <PendingApprovalsPanel
        items={view.pendingApprovals}
        canApproveCatalog={canApproveCatalog}
        productQuestionsReady={view.productQuestionsReady}
        followupsReady={view.followupsReady}
      />

      <CentralRouterPanel
        route={central.route}
        defaultIntent={central.defaultIntent}
        enabled={ag01}
        canTurnOn={canApproveCatalog}
      />
    </>
  );
}
