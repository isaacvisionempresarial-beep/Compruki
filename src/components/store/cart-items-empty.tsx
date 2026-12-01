export function CartItemsEmpty() {
  return (
    <div className="elevate-1 rounded-[18px] border border-dashed border-line bg-card/80 px-4 py-10 text-center">
      <p className="store-display text-base font-bold tracking-tight">Carrito vacío</p>
      <p className="mt-1 text-sm leading-5 text-muted">Agrega algo desde la tienda. Vacío no registra pedido ni cobra.</p>
    </div>
  );
}