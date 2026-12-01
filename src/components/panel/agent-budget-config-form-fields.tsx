"use client";

import type { AgentBudgetConfigFormFieldsProps } from "@/components/panel/agent-budget-config-form-fields-props";
import { AgentBudgetConfigFormFieldsInputs } from "@/components/panel/agent-budget-config-form-fields-inputs";
import { AgentBudgetConfigFormFieldsStatus } from "@/components/panel/agent-budget-config-form-fields-status";

export function AgentBudgetConfigFormFields({
  role,
  enabled,
  budget,
  notes,
  canEdit,
  pending,
  state,
  action,
}: AgentBudgetConfigFormFieldsProps) {
  return (
    <>
      <form action={action} className="mt-3 grid gap-2">
        <AgentBudgetConfigFormFieldsInputs
          role={role}
          enabled={enabled}
          budget={budget}
          notes={notes}
          canEdit={canEdit}
        />
        {!canEdit ? (
          <p role="status" className="text-sm font-medium text-coral">
            Solo el propietario puede cambiar esta configuración. No cobra ni cambia pedidos.
          </p>
        ) : null}
        <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
          <button
            type="submit"
            disabled={pending || !canEdit}
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle disabled:opacity-55"
          >
            {pending ? "Guardando…" : "Guardar"}
          </button>
        </nav>
      </form>
      <AgentBudgetConfigFormFieldsStatus state={state} />
    </>
  );
}