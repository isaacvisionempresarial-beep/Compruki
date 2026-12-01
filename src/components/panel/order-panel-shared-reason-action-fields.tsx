"use client";

import { type StoreOrder } from "@/lib/store-order";

export function ReasonActionFields({
  order,
  itemId,
  reason,
  setReason,
}: {
  order: StoreOrder;
  itemId: string;
  reason: string;
  setReason: (value: string) => void;
}) {
  return (
    <>
      <input type="hidden" name="orderId" value={order.id} />
      <input type="hidden" name="intent" value={itemId} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Motivo</p>
      <label className="text-sm font-semibold" htmlFor={`motivo-${order.id}-${itemId}`}>
        Motivo para el cliente
        <textarea
          id={`motivo-${order.id}-${itemId}`}
          name="customerReason"
          rows={3}
          maxLength={160}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          className="mt-1 min-h-20 w-full rounded-[10px] border border-line bg-card px-3 py-2 text-sm leading-5 font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none"
        />
        <span className="mt-1 block text-xs font-normal leading-5 text-muted">
          Hasta 160 caracteres. Vacío bloquea el botón. No sale en Dropi. El total guardado no cambia.
          {itemId === "devolver" && order.collected ? " Se quita la marca de cobro." : ""}
        </span>
      </label>
    </>
  );
}
