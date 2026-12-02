export function CartHeroCopy({ buyerName }: { buyerName?: string | null }) {
  return (
    <div className="min-w-0 max-w-md">
      <p className="text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">Tu selección</p>
      <h1 className="store-display mt-1.5 text-[1.85rem] leading-tight font-extrabold tracking-[-0.03em]">Carrito</h1>
      <p className="mt-1.5 text-sm leading-5 text-muted">Precios publicados · Pagas al recibir · Envío aparte. Todavía no es un pedido.</p>
      {buyerName ? <p className="mt-2 text-sm font-semibold text-accent-strong">Sesión: {buyerName}</p> : null}
    </div>
  ); }
