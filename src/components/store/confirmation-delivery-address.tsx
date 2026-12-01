"use client";

import { useConfirmationDeliveryAddressLists } from "@/components/store/confirmation-delivery-address-lists";
import { ConfirmationDeliveryAddressContact } from "@/components/store/confirmation-delivery-address-contact";
import { ConfirmationDeliveryAddressPlace } from "@/components/store/confirmation-delivery-address-place";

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
}: {
  customerName: string;
  setCustomerName: (value: string) => void;
  phone: string;
  setPhone: (value: string) => void;
  documentId: string;
  setDocumentId: (value: string) => void;
  department: string;
  setDepartment: (value: string) => void;
  city: string;
  setCity: (value: string) => void;
  address: string;
  setAddress: (value: string) => void;
  reference: string;
  setReference: (value: string) => void;
}) {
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