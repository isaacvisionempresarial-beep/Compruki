"use client";

import { DeliveryContactNamePhoneFields } from "@/components/panel/order-panel-delivery-contact-fields-inputs";
import { DeliveryContactDocumentField } from "@/components/panel/order-panel-delivery-contact-fields-doc";

export function DeliveryContactFields({
  orderId,
  name,
  phone,
  documentId,
  setName,
  setPhone,
  setDocumentId,
}: {
  orderId: string;
  name: string;
  phone: string;
  documentId: string;
  setName: (value: string) => void;
  setPhone: (value: string) => void;
  setDocumentId: (value: string) => void;
}) {
  return (
    <>
      <DeliveryContactNamePhoneFields
        orderId={orderId}
        name={name}
        phone={phone}
        setName={setName}
        setPhone={setPhone}
      />
      <DeliveryContactDocumentField orderId={orderId} documentId={documentId} setDocumentId={setDocumentId} />
    </>
  );
}
