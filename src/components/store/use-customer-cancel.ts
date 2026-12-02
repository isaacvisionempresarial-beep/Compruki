"use client";
import { useActionState, useState } from "react";
import { customerStatusNote, type CustomerOrder } from "@/lib/store-order";
import { cancelCustomerOrderAction } from "@/server/customer-lookup";
import { cancelInitial } from "@/components/store/confirmation-shared";
export function useCustomerCancel(order: CustomerOrder) {
  const [state, action, pending] = useActionState(cancelCustomerOrderAction, cancelInitial), [reason, setReason] = useState("");
  const next = reason.trim().replace(/\s+/g, " "), canSave = Boolean(next) && next.length <= 160;
  const preview = canSave ? customerStatusNote("cancelado", next, true, order.collected) : null;
  return { state, action, pending, reason, setReason, canSave, preview };
}
