export function AgentBudgetConfigFormFieldsInputsNotes({
  notes,
  canEdit,
}: {
  notes: string;
  canEdit: boolean;
}) {
  return (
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
  );
}
