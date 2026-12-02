"use client";

import { DeliveryLocationAddressField } from "@/components/panel/order-panel-delivery-location-address-field";
import { DeliveryLocationReferenceField } from "@/components/panel/order-panel-delivery-location-reference-field";
import type { DeliveryLocationAddressFieldsProps } from "@/components/panel/order-panel-delivery-location-address-fields-props";

export function DeliveryLocationAddressFields({ orderId, address, reference, setAddress, setReference, providerRef }: DeliveryLocationAddressFieldsProps) {
  return (
    <>
      <DeliveryLocationAddressField orderId={orderId} address={address} setAddress={setAddress} />
      <DeliveryLocationReferenceField orderId={orderId} reference={reference} setReference={setReference} providerRef={providerRef} />
    </>
  );
}
