"use client";

import { freightInput } from "@/components/panel/order-panel-shared";
import type { DeliveryLocationAddressFieldsProps } from "@/components/panel/order-panel-delivery-location-address-fields-props";

export function DeliveryLocationAddressField({ orderId, address, setAddress }: Pick<DeliveryLocationAddressFieldsProps, "orderId" | "address" | "setAddress">) {
  return (
    <label className="text-sm font-semibold" htmlFor={`entrega-direccion-${orderId}`}>
      Dirección
      <input id={`entrega-direccion-${orderId}`} name="address" autoComplete="street-address" value={address} onChange={(event) => setAddress(event.target.value)} className={freightInput} />
      <span className="mt-1 block font-normal leading-5 text-muted"></span>
    </label>
  );
}
