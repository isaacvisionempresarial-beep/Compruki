import { DashboardAgentHomePanel } from "@/components/panel/dashboard-agent-home-panel";
import { DashboardMainSectionsAgentPending } from "@/components/panel/dashboard-main-sections-agent-pending";
import { DashboardMainSectionsLower } from "@/components/panel/dashboard-main-sections-lower";
import { DashboardOpsPanel } from "@/components/panel/dashboard-ops-panel";
import type { DashboardMainSectionsProps } from "@/components/panel/dashboard-main-sections-types";

export type { DashboardMainSectionsProps } from "@/components/panel/dashboard-main-sections-types";

export function DashboardMainSections(props: DashboardMainSectionsProps) {
  const { agentPendingSummary, canApproveCatalog, agentHome, opsCards } = props;
  return (
    <>
      <DashboardOpsPanel cards={opsCards} />
      {agentHome ? <DashboardAgentHomePanel agentHome={agentHome} /> : null}
      {agentPendingSummary ? (
        <DashboardMainSectionsAgentPending
          agentPendingSummary={agentPendingSummary}
          canApproveCatalog={canApproveCatalog}
        />
      ) : null}
      <DashboardMainSectionsLower {...props} />
    </>
  );
}