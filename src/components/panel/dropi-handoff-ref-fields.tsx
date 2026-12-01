"use client";

import { dropiNumberHint, type StoreOrder } from "@/lib/store-order";

const fieldClass =
  "mt-1 h-10 w-full rounded-[10px] border border-line bg-canvas px-3 text-sm font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none";

export function DropiRefFields({
  order,
  value,
  onChange,
  canSave,
}: {
  order: StoreOrder;
  value: string;
  onChange: (value: string) => void;
  canSave: boolean;
}) {
  return (
    <>
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Dato</p>
      <label className="text-sm font-semibold" htmlFor={`dropi-${order.id}`}>
        Número en Dropi
        <input
          id={`dropi-${order.id}`}
          title="Escribirlo no envía el pedido ni cobra. El total guardado no cambia."
          name="providerRef"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          maxLength={40}
          autoComplete="off"
          className={fieldClass}
        />
        <span className="mt-1 block font-normal leading-5 text-muted">
          {dropiNumberHint(order)} El total guardado no cambia.
          {canSave ? "" : " Vacío o sin un cambio: el botón queda bloqueado."}
        </span>
      </label>
    </>
  );
}
