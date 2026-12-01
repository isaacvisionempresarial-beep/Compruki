"use client";

import { useState } from "react";

export function useCheckoutScreenForm(defaults?: { customerName?: string; phone?: string }) {
  const [customerName, setCustomerName] = useState(defaults?.customerName ?? "");
  const [phone, setPhone] = useState(defaults?.phone ?? "");
  const [documentId, setDocumentId] = useState("");
  const [city, setCity] = useState("");
  const [department, setDepartment] = useState("");
  const [address, setAddress] = useState("");
  const [reference, setReference] = useState("");
  const [accepted, setAccepted] = useState(false);

  return {
    customerName,
    setCustomerName,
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
    accepted,
    setAccepted,
  };
}
