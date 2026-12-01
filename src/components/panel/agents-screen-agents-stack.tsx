import { AgentsScreenAgentsStackDiscovery } from "@/components/panel/agents-screen-agents-stack-discovery";
import { AgentsScreenAgentsStackSupport } from "@/components/panel/agents-screen-agents-stack-support";
import { resolveAgentsStackRoles } from "@/components/panel/agents-screen-agents-stack-roles";
import { agentsStackSupportArgs } from "@/components/panel/agents-screen-agents-stack-support-args";
import type { AgentsScreenAgentsStackProps } from "@/components/panel/agents-screen-agents-stack-types";

export type { AgentsScreenAgentsStackProps } from "@/components/panel/agents-screen-agents-stack-types";

export function AgentsScreenAgentsStack(props: AgentsScreenAgentsStackProps) {
  const roles = resolveAgentsStackRoles(props.view);
  const { explorer, creator, campaign, saasGuide = null, canApproveCatalog = false } = props;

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
      <AgentsScreenAgentsStackSupport {...agentsStackSupportArgs(props, roles)} />
    </>
  );
}
