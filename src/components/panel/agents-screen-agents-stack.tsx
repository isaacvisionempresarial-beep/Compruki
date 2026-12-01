import { AgentsScreenAgentsStackDiscovery } from "@/components/panel/agents-screen-agents-stack-discovery";
import { AgentsScreenAgentsStackSupport } from "@/components/panel/agents-screen-agents-stack-support";
import { resolveAgentsStackRoles } from "@/components/panel/agents-screen-agents-stack-roles";
import type { AgentsScreenAgentsStackProps } from "@/components/panel/agents-screen-agents-stack-types";

export type { AgentsScreenAgentsStackProps } from "@/components/panel/agents-screen-agents-stack-types";

export function AgentsScreenAgentsStack(props: AgentsScreenAgentsStackProps) {
  const {
    view,
    analyst,
    analystReading = null,
    marginSku = "",
    explorer,
    creator,
    campaign,
    saasGuide = null,
    canApproveCatalog = false,
  } = props;
  const roles = resolveAgentsStackRoles(view);

  return (
    <>
      <p className="mt-6 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Agentes</p>
      <AgentsScreenAgentsStackDiscovery
        explorer={explorer}
        creator={creator}
        campaign={campaign}
        saasGuide={saasGuide}
        ag02={roles.ag02}
        ag03={roles.ag03}
        ag08On={roles.ag08On}
        ag10On={roles.ag10On}
        canApproveCatalog={canApproveCatalog}
      />
      <AgentsScreenAgentsStackSupport
        view={view}
        analyst={analyst}
        analystReading={analystReading}
        marginSku={marginSku}
        explorer={explorer}
        creatorSku={creator.selectedSku}
        budgetRoles={roles.budgetRoles}
        later={roles.later}
        ag04={roles.ag04}
        ag05={roles.ag05}
        ag06={roles.ag06}
        ag07={roles.ag07}
        ag08={roles.ag08}
        ag09={roles.ag09}
        ag10={roles.ag10}
        ag11={roles.ag11}
        canApproveCatalog={canApproveCatalog}
      />
    </>
  );
}
