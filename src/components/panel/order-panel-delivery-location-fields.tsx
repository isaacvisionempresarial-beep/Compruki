"use client";

import { DeliveryLocationAddressFields } from "@/components/panel/order-panel-delivery-location-address-fields";
import { DeliveryLocationRegionFields } from "@/components/panel/order-panel-delivery-location-region-fields";
import type { DeliveryLocationFieldsProps } from "@/components/panel/order-panel-delivery-location-fields-props";

export function DeliveryLocationFields({
  orderId,
  department,
  city,
  address,
  reference,
  departments,
  cities,
  setDepartment,
  setCity,
  setAddress,
  setReference,
  providerRef,
}: DeliveryLocationFieldsProps) {
  return (
    <>
      <DeliveryLocationRegionFields
        orderId={orderId}
        department={department}
        city={city}
        departments={departments}
        cities={cities}
        setDepartment={setDepartment}
        setCity={setCity}
      />
      <DeliveryLocationAddressFields
        orderId={orderId}
        address={address}
        reference={reference}
        setAddress={setAddress}
        setReference={setReference}
        providerRef={providerRef}
      />
    </>
  );
}