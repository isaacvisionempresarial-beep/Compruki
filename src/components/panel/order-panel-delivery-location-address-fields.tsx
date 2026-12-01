"use client";

import { freightInput } from "@/components/panel/order-panel-shared";

export function DeliveryLocationAddressFields({
  orderId,
  address,
  reference,
  setAddress,
  setReference,
  providerRef,
}: {
  orderId: string;
  address: string;
  reference: string;
  setAddress: (value: string) => void;
  setReference: (value: string) => void;
  providerRef?: string;
}) {
  return (
    <>
      <label className="text-sm font-semibold" htmlFor={`entrega-direccion-${orderId}`}>
        Dirección
        <input
          id={`entrega-direccion-${orderId}`}
          name="address"
          autoComplete="street-address"
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          className={freightInput}
        />
        <span className="mt-1 block font-normal leading-5 text-muted"></span>
      </label>
      <label className="text-sm font-semibold" htmlFor={`entrega-referencia-${orderId}`}>
        Barrio o referencia
        <input
          id={`entrega-referencia-${orderId}`}
          name="reference"
          autoComplete="off"
          value={reference}
          onChange={(event) => setReference(event.target.value)}
          className={freightInput}
        />
        <span className="mt-1 block font-normal leading-5 text-muted">
          Opcional. Vacío: se quita. El cliente ve estos datos en su confirmación. Guardar aquí no cambia nada en Dropi. El
          total guardado no cambia.
          {providerRef ? " Si ya lo creaste allá, corrige también esa orden." : ""} Sin un cambio válido el botón queda
          bloqueado.
        </span>
      </label>
    </>
  );
}