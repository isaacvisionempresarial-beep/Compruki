import type { AgentBudgetRoleCard } from "@/components/panel/agent-budget-config-form-types";
import { AgentBudgetConfigFormFieldsInputsBudget } from "@/components/panel/agent-budget-config-form-fields-inputs-budget";
import { AgentBudgetConfigFormFieldsInputsNotes } from "@/components/panel/agent-budget-config-form-fields-inputs-notes";

export function AgentBudgetConfigFormFieldsInputs({
  role,
  enabled,
  budget,
  notes,
  canEdit,
}: {
  role: AgentBudgetRoleCard;
  enabled: boolean;
  budget: number;
  notes: string;
  canEdit: boolean;
}) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Ajuste</p>
      <input type="hidden" name="agentId" value={role.id} />
      <label className="flex items-center gap-2 text-sm font-semibold">
        <input
          type="checkbox"
          name="enabled"
          defaultChecked={enabled}
          disabled={!canEdit}
          className="h-4 w-4 accent-[var(--color-accent,#0d9488)] disabled:opacity-55"
        />
        Rol activo (bloquea herramientas si está apagado)
      </label>
      <AgentBudgetConfigFormFieldsInputsBudget budget={budget} canEdit={canEdit} />
      <AgentBudgetConfigFormFieldsInputsNotes notes={notes} canEdit={canEdit} />
    </>
  );
}
