"use client";

import { useActionState } from "react";
import type { CustomerOrder } from "@/lib/store-order";
import { correctCustomerDeliveryAction } from "@/server/customer-lookup";
import { deliveryInitial } from "@/components/store/confirmation-shared";
import { useConfirmationDeliveryDraft } from "@/components/store/confirmation-delivery-state";
import { useConfirmationDeliveryFields } from "@/components/store/confirmation-delivery-fields-state";

export function useConfirmationDelivery(order: CustomerOrder) {
  const [state, action, pending] = useActionState(correctCustomerDeliveryAction, deliveryInitial);
  const fields = useConfirmationDeliveryFields(order);
  const { canSave, previewText } = useConfirmationDeliveryDraft(order, fields);
  return { state, action, pending, fields, canSave, previewText };
}
