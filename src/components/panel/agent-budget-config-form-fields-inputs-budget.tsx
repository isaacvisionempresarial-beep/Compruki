export function AgentBudgetConfigFormFieldsInputsBudget({
  budget,
  canEdit,
}: {
  budget: number;
  canEdit: boolean;
}) {
  return (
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
  );
}
