"use client";

import { DeliveryContactFields } from "@/components/panel/order-panel-delivery-contact-fields";
import { DeliveryLocationFields } from "@/components/panel/order-panel-delivery-location-fields";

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
}: {
  orderId: string;
  name: string;
  phone: string;
  documentId: string;
  department: string;
  city: string;
  address: string;
  reference: string;
  departments: string[];
  cities: string[];
  setName: (value: string) => void;
  setPhone: (value: string) => void;
  setDocumentId: (value: string) => void;
  setDepartment: (value: string) => void;
  setCity: (value: string) => void;
  setAddress: (value: string) => void;
  setReference: (value: string) => void;
  providerRef?: string;
}) {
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