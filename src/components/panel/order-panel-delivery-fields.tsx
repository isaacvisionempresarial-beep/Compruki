"use client";

import { DeliveryContactFields } from "@/components/panel/order-panel-delivery-contact-fields";
import { DeliveryLocationFields } from "@/components/panel/order-panel-delivery-location-fields";
import type { DeliveryFieldsProps } from "@/components/panel/order-panel-delivery-fields-props";

export function DeliveryFields({
  orderId,
  name,
  phone,
  documentId,
  department,
  city,
  address,
  reference,
  departments,
  cities,
  setName,
  setPhone,
  setDocumentId,
  setDepartment,
  setCity,
  setAddress,
  setReference,
  providerRef,
}: DeliveryFieldsProps) {
  return (
    <>
      <DeliveryContactFields
        orderId={orderId}
        name={name}
        phone={phone}
        documentId={documentId}
        setName={setName}
        setPhone={setPhone}
        setDocumentId={setDocumentId}
      />
      <DeliveryLocationFields
        orderId={orderId}
        department={department}
        city={city}
        address={address}
        reference={reference}
        departments={departments}
        cities={cities}
        setDepartment={setDepartment}
        setCity={setCity}
        setAddress={setAddress}
        setReference={setReference}
        providerRef={providerRef}
      />
    </>
  );
}
