"use client";

export function ProductBuyBoxFormFootnotes({ added }: { added: boolean }) {
  return (
    <>
      <p className="text-xs leading-5 text-muted">Pedirlo lleva al pago. No confirma el pedido ni cobra. Agregarlo no registra pedido ni cobra.</p>
      {added ? <p className="text-sm text-accent-strong" role="status">Quedó en el carrito. No registra pedido ni es dinero cobrado.</p> : null}
    </>
  );
}
