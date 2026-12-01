"use client";

import { useActionState } from "react";
import type { AgentMonthSpend } from "@/server/agent-gateway";
import { saveAgentConfigAction, type SaveAgentConfigState } from "@/server/agent-config-actions";
import { AgentBudgetConfigFormFields } from "@/components/panel/agent-budget-config-form-fields";
import { AgentBudgetConfigFormHeader } from "@/components/panel/agent-budget-config-form-header";
import type { AgentBudgetRoleCard } from "@/components/panel/agent-budget-config-form-types";

export type { AgentBudgetRoleCard } from "@/components/panel/agent-budget-config-form-types";

const initial: SaveAgentConfigState = { error: null, message: null };

export function AgentBudgetConfigForm({
  role,
  spend,
  canEdit,
}: {
  role: AgentBudgetRoleCard;
  spend: AgentMonthSpend;
  canEdit: boolean;
}) {
  const [state, action, pending] = useActionState(saveAgentConfigAction, initial);
  const enabled = role.config?.enabled === true;
  const budget = role.config?.monthlyBudgetCop ?? 0;
  const notes = role.config?.notes ?? "";

  return (
    <article className="elevate-1 rounded-[14px] border border-line bg-card px-4 py-3">
      <AgentBudgetConfigFormHeader role={role} spend={spend} enabled={enabled} budget={budget} />
      <AgentBudgetConfigFormFields
        role={role}
        enabled={enabled}
        budget={budget}
        notes={notes}
        canEdit={canEdit}
        pending={pending}
        state={state}
        action={action}
      />
    </article>
  );
}