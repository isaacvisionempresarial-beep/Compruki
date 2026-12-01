"use client";

import { useState } from "react";
import { validateCustomerReason, type StoreOrder } from "@/lib/store-order";

export function useOrderPanelNotesReasonState(order: StoreOrder) {
  const [reason, setReason] = useState(order.customerReason ?? "");
  const [syncedReason, setSyncedReason] = useState(order.customerReason);
  if (order.customerReason !== syncedReason) {
    setSyncedReason(order.customerReason);
    setReason(order.customerReason ?? "");
  }
  const next = validateCustomerReason(reason).value ?? "";
  const current = (order.customerReason ?? "").trim().replace(/\s+/g, " ");
  const canSave = Boolean(next) && next !== current;
  return { reason, setReason, next, canSave };
}