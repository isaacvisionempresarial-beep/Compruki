"use client";

import { useMemo, useState } from "react";
import { citiesForDepartment, listColombiaDepartments } from "@/lib/colombia-places";
import { dropiHandoffText, validateDelivery, type StoreOrder } from "@/lib/store-order";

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

  const checked = validateDelivery({
    customerName: name,
    phone,
    city,
    department,
    address,
    reference,
    document: documentId,
  });
  const draft = checked.value;
  const unchanged =
    Boolean(draft) &&
    draft!.customerName === order.customerName &&
    draft!.phone === order.phone &&
    draft!.city === order.city &&
    draft!.department === (order.department ?? "") &&
    draft!.address === order.address &&
    draft!.reference === order.reference &&
    draft!.document === (order.document ?? "");
  const canSave = Boolean(draft) && !unchanged;
  const previewText =
    canSave && draft
      ? dropiHandoffText({
          ...order,
          customerName: draft.customerName,
          phone: draft.phone,
          document: draft.document || undefined,
          department: draft.department || undefined,
          city: draft.city,
          address: draft.address,
          reference: draft.reference,
        })
      : null;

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