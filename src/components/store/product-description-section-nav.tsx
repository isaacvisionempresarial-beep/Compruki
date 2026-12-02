export function ProductDescriptionSectionNav() {
  return (
    <>
      <nav aria-label="Vista" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <a href="#detalles" title="Ir ahí no cambia el precio publicado ni crea un pedido." className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle">Ver antes de pedir</a>
      </nav>
      <p className="mt-1 text-xs leading-5 text-muted">Ir ahí no cambia el precio publicado ni crea un pedido.</p>
    </>
  );
}
