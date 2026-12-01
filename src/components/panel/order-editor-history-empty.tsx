export function OrderEditorHistoryEmpty() {
  return (
    <div className="mt-2 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
      <p className="mt-0.5 text-sm text-muted">Todavía no hay movimientos anotados.</p>
    </div>
  );
}
