export function ContentCreatorSavedListEmpty() {
  return (
    <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-4 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
      <p className="mt-0.5 text-sm text-muted">Aún no hay borradores guardados. Si falla al guardar, ejecuta <span className="font-semibold">005_content_drafts.sql</span>.</p>
    </div>
  );
}
