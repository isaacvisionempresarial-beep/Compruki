import type { AgentMonthSpend } from "@/server/agent-gateway";
import type { AgentBudgetRoleCard } from "@/components/panel/agent-budget-config-form-types";

export type AgentBudgetConfigFormProps = { role: AgentBudgetRoleCard; spend: AgentMonthSpend; canEdit: boolean };
