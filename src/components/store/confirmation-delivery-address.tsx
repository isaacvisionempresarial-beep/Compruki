"use client";

import { useConfirmationDeliveryAddressLists } from "@/components/store/confirmation-delivery-address-lists";
import { ConfirmationDeliveryAddressContact } from "@/components/store/confirmation-delivery-address-contact";
import { ConfirmationDeliveryAddressPlace } from "@/components/store/confirmation-delivery-address-place";
import type { ConfirmationDeliveryAddressProps } from "@/components/store/confirmation-delivery-address-props";

export function ConfirmationDeliveryAddress({
  customerName,
  setCustomerName,
  phone,
  setPhone,
  documentId,
  setDocumentId,
  department,
  setDepartment,
  city,
  setCity,
  address,
  setAddress,
  reference,
  setReference,
}: ConfirmationDeliveryAddressProps) {
  const { departments, cities } = useConfirmationDeliveryAddressLists(department, city);

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <ConfirmationDeliveryAddressContact
        customerName={customerName}
        setCustomerName={setCustomerName}
        phone={phone}
        setPhone={setPhone}
        documentId={documentId}
        setDocumentId={setDocumentId}
      />
      <ConfirmationDeliveryAddressPlace
        department={department}
        setDepartment={setDepartment}
        city={city}
        setCity={setCity}
        address={address}
        setAddress={setAddress}
        reference={reference}
        setReference={setReference}
        departments={departments}
        cities={cities}
      />
    </div>
  );
}
