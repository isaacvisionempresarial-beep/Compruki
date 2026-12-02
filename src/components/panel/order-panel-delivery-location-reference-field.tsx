"use client";

import { freightInput } from "@/components/panel/order-panel-shared";
import type { DeliveryLocationAddressFieldsProps } from "@/components/panel/order-panel-delivery-location-address-fields-props";

export function DeliveryLocationReferenceField({ orderId, reference, setReference, providerRef }: Pick<DeliveryLocationAddressFieldsProps, "orderId" | "reference" | "setReference" | "providerRef">) {
  return (
    <label className="text-sm font-semibold" htmlFor={`entrega-referencia-${orderId}`}>
      Barrio o referencia
      <input id={`entrega-referencia-${orderId}`} name="reference" autoComplete="off" value={reference} onChange={(event) => setReference(event.target.value)} className={freightInput} />
      <span className="mt-1 block font-normal leading-5 text-muted">Opcional. Vacío: se quita. El cliente ve estos datos en su confirmación. Guardar aquí no cambia nada en Dropi. El total guardado no cambia.{providerRef ? " Si ya lo creaste allá, corrige también esa orden." : ""} Sin un cambio válido el botón queda bloqueado.</span>
    </label>
  );
}
