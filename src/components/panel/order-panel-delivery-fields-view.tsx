"use client";

import { DeliveryContactFields } from "@/components/panel/order-panel-delivery-contact-fields";
import { DeliveryLocationFields } from "@/components/panel/order-panel-delivery-location-fields";
import type { DeliveryFieldsProps } from "@/components/panel/order-panel-delivery-fields-props";

export function DeliveryFieldsView(props: DeliveryFieldsProps) {
  const contact = {
    orderId: props.orderId,
    name: props.name,
    phone: props.phone,
    documentId: props.documentId,
    setName: props.setName,
    setPhone: props.setPhone,
    setDocumentId: props.setDocumentId,
  };
  const location = {
    orderId: props.orderId,
    department: props.department,
    city: props.city,
    address: props.address,
    reference: props.reference,
    departments: props.departments,
    cities: props.cities,
    setDepartment: props.setDepartment,
    setCity: props.setCity,
    setAddress: props.setAddress,
    setReference: props.setReference,
    providerRef: props.providerRef,
  };
  return (
    <>
      <DeliveryContactFields {...contact} />
      <DeliveryLocationFields {...location} />
    </>
  );
}