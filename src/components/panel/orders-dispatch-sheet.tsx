"use client";

import { dispatchSheetOrders, dispatchSheetText, type StoreOrder } from "@/lib/store-order";
import { useDispatchSheetCopy } from "@/components/panel/orders-dispatch-sheet-copy";
import { DispatchSheetEmpty } from "@/components/panel/orders-dispatch-sheet-empty";
import { DispatchSheetRow } from "@/components/panel/orders-dispatch-sheet-row";
import { DispatchSheetBulk } from "@/components/panel/orders-dispatch-sheet-bulk";

export function DispatchSheet({ orders, moved }: { orders: StoreOrder[]; moved: boolean }) {
  const rows = dispatchSheetOrders(orders);
  const text = dispatchSheetText(rows);
  const { copiedId, failedId, copy } = useDispatchSheetCopy();

  return (
    <section className="mt-5" aria-labelledby="hoja-despacho-titulo">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Despacho</p>
      <h2 id="hoja-despacho-titulo" className="mt-0.5 text-base font-bold">
        Datos para Dropi ({rows.length})
      </h2>
      <p className="mt-0.5 text-xs leading-5 text-muted">
        {moved
          ? "Confirmados, en preparación o en despacho movidos en este período. Copia un pedido (nombre, celular, dirección) para pegarlo en Dropi a mano."
          : "Confirmados, en preparación o en despacho de este período. Copia un pedido para pegarlo en Dropi a mano."}{" "}
        No crea el pedido en Dropi ni cambia el total guardado.
      </p>
      {rows.length === 0 ? (
        <DispatchSheetEmpty />
      ) : (
        <div className="mt-2 space-y-2">
          <ul className="space-y-2">
            {rows.map((order) => (
              <DispatchSheetRow
                key={order.id}
                order={order}
                copiedId={copiedId}
                failedId={failedId}
                onCopy={copy}
              />
            ))}
          </ul>
          <DispatchSheetBulk text={text} copiedId={copiedId} failedId={failedId} onCopy={copy} />
        </div>
      )}
    </section>
  );
}