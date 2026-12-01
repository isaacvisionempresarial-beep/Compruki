"use client";

import { DeliveryLocationAddressFields } from "@/components/panel/order-panel-delivery-location-address-fields";
import { DeliveryLocationRegionFields } from "@/components/panel/order-panel-delivery-location-region-fields";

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
}: {
  orderId: string;
  department: string;
  city: string;
  address: string;
  reference: string;
  departments: string[];
  cities: string[];
  setDepartment: (value: string) => void;
  setCity: (value: string) => void;
  setAddress: (value: string) => void;
  setReference: (value: string) => void;
  providerRef?: string;
}) {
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