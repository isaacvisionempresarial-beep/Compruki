import { AgentsScreenAgentsStackDiscovery } from "@/components/panel/agents-screen-agents-stack-discovery";
import { AgentsScreenAgentsStackSupport } from "@/components/panel/agents-screen-agents-stack-support";
import { resolveAgentsStackRoles } from "@/components/panel/agents-screen-agents-stack-roles";
import type { AgentsScreenAgentsStackProps } from "@/components/panel/agents-screen-agents-stack-types";

export type { AgentsScreenAgentsStackProps } from "@/components/panel/agents-screen-agents-stack-types";

export function AgentsScreenAgentsStack({
  view,
  analyst,
  analystReading = null,
  marginSku = "",
  explorer,
  creator,
  campaign,
  saasGuide = null,
  canApproveCatalog = false,
}: AgentsScreenAgentsStackProps) {
  const {
    budgetRoles,
    later,
    ag05,
    ag06,
    ag07,
    ag08,
    ag09,
    ag10,
    ag11,
    ag02,
    ag03,
    ag04,
    ag08On,
    ag10On,
  } = resolveAgentsStackRoles(view);

  return (
    <>
      <p className="mt-6 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Agentes</p>

      <AgentsScreenAgentsStackDiscovery
        explorer={explorer}
        creator={creator}
        campaign={campaign}
        saasGuide={saasGuide}
        ag02={ag02}
        ag03={ag03}
        ag08On={ag08On}
        ag10On={ag10On}
        canApproveCatalog={canApproveCatalog}
      />

      <AgentsScreenAgentsStackSupport
        view={view}
        analyst={analyst}
        analystReading={analystReading}
        marginSku={marginSku}
        explorer={explorer}
        creatorSku={creator.selectedSku}
        budgetRoles={budgetRoles}
        later={later}
        ag04={ag04}
        ag05={ag05}
        ag06={ag06}
        ag07={ag07}
        ag08={ag08}
        ag09={ag09}
        ag10={ag10}
        ag11={ag11}
        canApproveCatalog={canApproveCatalog}
      />
    </>
  );
}
