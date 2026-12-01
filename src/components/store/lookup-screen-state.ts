"use client";
import { useActionState, useState } from "react";
import { normalizeOrderNumber, normalizePhone } from "@/lib/store-order";
import { lookupOrderAction, type LookupOrderState } from "@/server/customer-lookup";
const initialState: LookupOrderState = { error: null };
export function useLookupScreenState() {
  const [state, formAction, pending] = useActionState(lookupOrderAction, initialState);
  const [number, setNumber] = useState(""), [phone, setPhone] = useState("");
  const orderNumber = normalizeOrderNumber(number), phoneNumber = normalizePhone(phone);
  const canSearch = /^P-\d{4,6}$/.test(orderNumber) && /^3\d{9}$/.test(phoneNumber);
  return { state, formAction, pending, number, setNumber, phone, setPhone, orderNumber, phoneNumber, canSearch };
}
