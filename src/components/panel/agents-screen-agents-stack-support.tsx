import { AgentBudgetPanel } from "@/components/panel/agent-budget-panel";
import { AgentsAnalystPanel } from "@/components/panel/agents-analyst-panel";
import { AgentsLaterRoles, AgentsLiteRoles } from "@/components/panel/agents-lite-roles";
import type { AgentCenterView } from "@/server/agent-gateway";
import type { AnalystReading, AnalystToolkit } from "@/server/agent-tools";
import type { ExplorerShortlist } from "@/server/agent-explorer";

type Role = AgentCenterView["roles"][number];

export function AgentsScreenAgentsStackSupport({
  view,
  analyst,
  analystReading,
  marginSku,
  explorer,
  creatorSku,
  budgetRoles,
  later,
  ag04,
  ag05,
  ag06,
  ag07,
  ag08,
  ag09,
  ag10,
  ag11,
  canApproveCatalog,
}: {
  view: AgentCenterView;
  analyst: AnalystToolkit;
  analystReading: AnalystReading | null;
  marginSku: string;
  explorer: ExplorerShortlist;
  creatorSku: string;
  budgetRoles: Role[];
  later: Role[];
  ag04: boolean;
  ag05?: Role;
  ag06?: Role;
  ag07?: Role;
  ag08?: Role;
  ag09?: Role;
  ag10?: Role;
  ag11?: Role;
  canApproveCatalog: boolean;
}) {
  return (
    <>
      <AgentsAnalystPanel
        analyst={analyst}
        analystReading={analystReading}
        marginSku={marginSku}
        explorerQuery={explorer.query}
        explorerCategory={explorer.category}
        creatorSku={creatorSku}
        enabled={ag04}
        canApproveCatalog={canApproveCatalog}
      />

      <AgentBudgetPanel
        roles={budgetRoles.map((role) => ({
          id: role.id,
          name: role.name,
          job: role.job,
          config: role.config,
        }))}
        monthSpend={view.monthSpend}
        canEdit={canApproveCatalog}
      />

      <AgentsLiteRoles
        ag05={ag05}
        ag06={ag06}
        ag07={ag07}
        ag08={ag08}
        ag09={ag09}
        ag10={ag10}
        ag11={ag11}
      />

      <AgentsLaterRoles later={later} />
    </>
  );
}