"use client";

import { useState } from "react";
import { type StoreOrder } from "@/lib/store-order";

export function useDeliveryFormSyncedFields(order: StoreOrder) {
  const [name, setName] = useState(order.customerName);
  const [phone, setPhone] = useState(order.phone);
  const [documentId, setDocumentId] = useState(order.document ?? "");
  const [city, setCity] = useState(order.city);
  const [department, setDepartment] = useState(order.department ?? "");
  const [address, setAddress] = useState(order.address);
  const [reference, setReference] = useState(order.reference);
  const deliveryKey = `${order.customerName}|${order.phone}|${order.document ?? ""}|${order.city}|${order.department ?? ""}|${order.address}|${order.reference}`;
  const [syncedDelivery, setSyncedDelivery] = useState(deliveryKey);
  if (deliveryKey !== syncedDelivery) {
    setSyncedDelivery(deliveryKey);
    setName(order.customerName);
    setPhone(order.phone);
    setDocumentId(order.document ?? "");
    setCity(order.city);
    setDepartment(order.department ?? "");
    setAddress(order.address);
    setReference(order.reference);
  }
  return {
    name,
    setName,
    phone,
    setPhone,
    documentId,
    setDocumentId,
    city,
    setCity,
    department,
    setDepartment,
    address,
    setAddress,
    reference,
    setReference,
  };
}
