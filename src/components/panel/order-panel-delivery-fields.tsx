"use client";

import { DeliveryFieldsView } from "@/components/panel/order-panel-delivery-fields-view";
import type { DeliveryFieldsProps } from "@/components/panel/order-panel-delivery-fields-props";

export function DeliveryFields(props: DeliveryFieldsProps) {
  return <DeliveryFieldsView {...props} />;
}