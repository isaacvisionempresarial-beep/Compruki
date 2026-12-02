import { AgentBudgetConfigFormFields } from "@/components/panel/agent-budget-config-form-fields";
import { AgentBudgetConfigFormHeader } from "@/components/panel/agent-budget-config-form-header";
import { useAgentBudgetConfigForm } from "@/components/panel/use-agent-budget-config-form";
import type { AgentBudgetConfigFormProps } from "@/components/panel/agent-budget-config-form-props";

export function AgentBudgetConfigFormView({ role, spend, canEdit }: AgentBudgetConfigFormProps) {
  const { state, action, pending, enabled, budget, notes } = useAgentBudgetConfigForm(role);

  return (
    <article className="elevate-1 rounded-[14px] border border-line bg-card px-4 py-3">
      <AgentBudgetConfigFormHeader role={role} spend={spend} enabled={enabled} budget={budget} />
      <AgentBudgetConfigFormFields role={role} enabled={enabled} budget={budget} notes={notes} canEdit={canEdit} pending={pending} state={state} action={action} />
    </article>
  );
}
