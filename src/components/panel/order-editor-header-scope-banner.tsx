export function OrderEditorScopeBanner({ canManageOrderMoney }: { canManageOrderMoney: boolean }) {
  if (canManageOrderMoney) return null;
  return (
    <section className="elevate-1 mb-3 rounded-[14px] border border-line bg-card px-3 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Alcance</p>
      <p className="mt-1 text-sm text-muted">
        Solo el propietario anota el flete, el recaudo, copia el costo de la ficha, cambia cantidades o productos y marca
        o quita el cobro. Puedes seguir el estado, la entrega, la talla o el tamaño y el aviso al cliente.
      </p>
    </section>
  );
}