"use client";

import { useMemo, useState } from "react";
import { citiesForDepartment, listColombiaDepartments } from "@/lib/colombia-places";
import { type StoreOrder } from "@/lib/store-order";
import { buildDeliveryFormDraft } from "@/components/panel/use-delivery-form-state-draft";

const colombiaDepartments = listColombiaDepartments();

export function useDeliveryFormState(order: StoreOrder) {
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
  const departments = useMemo(() => {
    const listed = [...colombiaDepartments];
    if (department && !listed.includes(department)) listed.unshift(department);
    return listed;
  }, [department]);
  const cities = useMemo(() => {
    const listed = [...citiesForDepartment(department)];
    if (city && !listed.includes(city)) listed.unshift(city);
    return listed;
  }, [department, city]);

  const { canSave, previewText } = buildDeliveryFormDraft(order, {
    name,
    phone,
    documentId,
    city,
    department,
    address,
    reference,
  });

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
    departments,
    cities,
    canSave,
    previewText,
  };
}
