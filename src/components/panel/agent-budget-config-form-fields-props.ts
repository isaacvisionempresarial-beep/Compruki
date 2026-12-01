import type { SaveAgentConfigState } from "@/server/agent-config-actions";
import type { AgentBudgetRoleCard } from "@/components/panel/agent-budget-config-form-types";

export type AgentBudgetConfigFormFieldsProps = {
  role: AgentBudgetRoleCard;
  enabled: boolean;
  budget: number;
  notes: string;
  canEdit: boolean;
  pending: boolean;
  state: SaveAgentConfigState;
  action: (payload: FormData) => void;
};