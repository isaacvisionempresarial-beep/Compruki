import { spanPhrase, type CloseBasis, type OrderSpan } from "@/lib/store-order";

export function OrdersListSectionHeading({
  span,
  basis,
}: {
  span: OrderSpan;
  basis: CloseBasis;
}) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Lista</p>
      <h2 id="lista-pedidos" className="mt-0.5 text-base font-bold">
        {span === "todo"
          ? "Todos los pedidos"
          : basis === "movidos"
            ? `Movidos ${spanPhrase(span)}`
            : `Creados ${spanPhrase(span)}`}
      </h2>
      <p className="mt-0.5 text-xs leading-5 text-muted">
        Buscar o filtrar solo cambia esta lista. En cada pedido se abre la ficha. No cobra ni cambia el total guardado.
      </p>
    </>
  );
}
