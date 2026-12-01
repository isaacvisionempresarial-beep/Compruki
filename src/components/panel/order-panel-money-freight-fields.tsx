"use client";

import { FreightFormFieldsBody } from "@/components/panel/order-panel-money-freight-fields-body";
import type { FreightFormFieldsProps } from "@/components/panel/order-panel-money-freight-fields-props";

export function FreightFormFields(props: FreightFormFieldsProps) {
  return <FreightFormFieldsBody {...props} />;
}