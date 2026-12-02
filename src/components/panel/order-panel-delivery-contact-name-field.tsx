"use client";

import { freightInput } from "@/components/panel/order-panel-shared";

export function DeliveryContactNameField({ orderId, name, setName }: { orderId: string; name: string; setName: (value: string) => void }) {
  return (
    <label className="text-sm font-semibold" htmlFor={`entrega-nombre-${orderId}`}>
      Nombre de quien recibe
      <input id={`entrega-nombre-${orderId}`} name="customerName" value={name} autoComplete="name" onChange={(event) => setName(event.target.value)} className={freightInput} />
      <span className="mt-1 block font-normal leading-5 text-muted"></span>
    </label>
  );
}
