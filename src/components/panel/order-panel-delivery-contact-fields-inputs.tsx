"use client";

import { freightInput } from "@/components/panel/order-panel-shared";

export function DeliveryContactNamePhoneFields({
  orderId,
  name,
  phone,
  setName,
  setPhone,
}: {
  orderId: string;
  name: string;
  phone: string;
  setName: (value: string) => void;
  setPhone: (value: string) => void;
}) {
  return (
    <>
      <label className="text-sm font-semibold" htmlFor={`entrega-nombre-${orderId}`}>
        Nombre de quien recibe
        <input
          id={`entrega-nombre-${orderId}`}
          name="customerName"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="name"
          className={freightInput}
        />
        <span className="mt-1 block font-normal leading-5 text-muted"></span>
      </label>
      <label className="text-sm font-semibold" htmlFor={`entrega-celular-${orderId}`}>
        Celular
        <input
          id={`entrega-celular-${orderId}`}
          name="phone"
          inputMode="tel"
          autoComplete="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          className={freightInput}
        />
        <span className="mt-1 block font-normal leading-5 text-muted"></span>
      </label>
    </>
  );
}
