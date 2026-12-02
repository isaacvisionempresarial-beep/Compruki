"use client";
import { useState } from "react";
export function useCheckoutScreenForm(defaults?: { customerName?: string; phone?: string }) {
  const [customerName, setCustomerName] = useState(defaults?.customerName ?? ""), [phone, setPhone] = useState(defaults?.phone ?? "");
  const [documentId, setDocumentId] = useState(""), [city, setCity] = useState(""), [department, setDepartment] = useState("");
  const [address, setAddress] = useState(""), [reference, setReference] = useState(""), [accepted, setAccepted] = useState(false);
  return {
    customerName, setCustomerName, phone, setPhone, documentId, setDocumentId, city, setCity,
    department, setDepartment, address, setAddress, reference, setReference, accepted, setAccepted,
  };
}
