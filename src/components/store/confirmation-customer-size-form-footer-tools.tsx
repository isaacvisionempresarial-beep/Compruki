export function CustomerSizeFormFooterTools({ pending, canSave, saveLabel }: { pending: boolean; canSave: boolean; saveLabel: string }) {
  return (
    <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
      <button type="submit" title="Guardarla no cambia el total guardado ni cobra." disabled={pending || !canSave}
        className={`inline-flex h-9 scroll-mb-24 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"}`}>{pending ? "Guardando…" : saveLabel}</button>
    </nav>
  );
}
