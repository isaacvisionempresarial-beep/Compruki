"use client";

import type { SaveAgentConfigState } from "@/server/agent-config-actions";
import type { AgentBudgetRoleCard } from "@/components/panel/agent-budget-config-form-types";

export function AgentBudgetConfigFormFields({
  role,
  enabled,
  budget,
  notes,
  canEdit,
  pending,
  state,
  action,
}: {
  role: AgentBudgetRoleCard;
  enabled: boolean;
  budget: number;
  notes: string;
  canEdit: boolean;
  pending: boolean;
  state: SaveAgentConfigState;
  action: (payload: FormData) => void;
}) {
  return (
    <>
      <form action={action} className="mt-3 grid gap-2">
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
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">Tope mensual (COP)</span>
          <input
            name="monthlyBudgetCop"
            type="number"
            min={0}
            step={1000}
            defaultValue={budget}
            disabled={!canEdit}
            className="h-10 w-full rounded-[10px] border border-line bg-card px-3 text-sm focus:border-accent focus:outline-none disabled:opacity-55"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">Notas</span>
          <input
            name="notes"
            defaultValue={notes}
            maxLength={500}
            placeholder="Ej. solo borradores, sin publicar"
            disabled={!canEdit}
            className="h-10 w-full rounded-[10px] border border-line bg-card px-3 text-sm focus:border-accent focus:outline-none disabled:opacity-55"
          />
        </label>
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
      {state.error ? (
        <p role="alert" className="mt-2 text-sm font-medium text-danger">
          {state.error}
        </p>
      ) : null}
      {state.message ? (
        <p role="status" className="mt-2 text-sm font-medium text-accent-strong">
          {state.message}
        </p>
      ) : null}
    </>
  );
}