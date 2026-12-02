"use client";

import { useState } from "react";
import type { CustomerOrder } from "@/lib/store-order";

export function useConfirmationDeliveryFields(order: CustomerOrder) {
  const [customerName, setCustomerName] = useState(order.customerName), [phone, setPhone] = useState(order.phone);
  const [documentId, setDocumentId] = useState(order.document ?? ""), [department, setDepartment] = useState(order.department ?? "");
  const [city, setCity] = useState(order.city), [address, setAddress] = useState(order.address);
  const [reference, setReference] = useState(order.reference);

  return {
    customerName, setCustomerName, phone, setPhone, documentId, setDocumentId, department, setDepartment,
    city, setCity, address, setAddress, reference, setReference,
  };
}
