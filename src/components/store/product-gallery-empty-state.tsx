export function ProductGalleryEmptyState() {
  return (
    <div className="grid min-h-36 place-items-center rounded-[14px] border border-line bg-subtle px-4 text-center">
      <div><p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
        <p className="mt-0.5 text-sm font-semibold text-muted">Sin foto en la ficha</p>
        <p className="mt-1 text-xs text-muted">El precio publicado no cambia. La ficha muestra solo lo revisado en el catálogo.</p>
      </div>
    </div>
  ); }
