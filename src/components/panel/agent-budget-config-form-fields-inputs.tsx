import type { AgentBudgetRoleCard } from "@/components/panel/agent-budget-config-form-types";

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
    </>
  );
}
