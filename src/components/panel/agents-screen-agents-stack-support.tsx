import { AgentBudgetPanel } from "@/components/panel/agent-budget-panel";
import { AgentsAnalystPanel } from "@/components/panel/agents-analyst-panel";
import { AgentsLaterRoles, AgentsLiteRoles } from "@/components/panel/agents-lite-roles";
import type { AgentsScreenAgentsStackSupportProps } from "@/components/panel/agents-screen-agents-stack-support-props";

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
}: AgentsScreenAgentsStackSupportProps) {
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
