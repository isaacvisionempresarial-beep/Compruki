export function ProductScreenFooterNav() {
  return (
    <>
      <nav aria-label="Vista" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <a href="#contenido" title="Volver al inicio de esta ficha no registra pedido ni cobra." className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle">Volver al producto</a>
      </nav>
      <p className="mt-2 text-xs leading-5 text-muted">Volver al inicio de esta ficha no registra pedido ni cobra.</p>
    </>
  );
}
