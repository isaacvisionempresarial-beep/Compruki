"use client";

import { freightInput } from "@/components/panel/order-panel-shared";

export function DeliveryContactPhoneField({ orderId, phone, setPhone }: { orderId: string; phone: string; setPhone: (value: string) => void }) {
  return (
    <label className="text-sm font-semibold" htmlFor={`entrega-celular-${orderId}`}>
      Celular
      <input id={`entrega-celular-${orderId}`} name="phone" inputMode="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} className={freightInput} />
      <span className="mt-1 block font-normal leading-5 text-muted"></span>
    </label>
  );
}
