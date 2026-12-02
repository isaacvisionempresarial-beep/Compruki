"use client";

import { FreightFormFields } from "@/components/panel/order-panel-money-freight-fields";
import { freightFormBodyFieldProps, type FreightFormBodyProps } from "@/components/panel/order-panel-money-freight-form-props";
import { FreightFormPreview } from "@/components/panel/order-panel-money-freight-preview";
import { FreightFormSubmit } from "@/components/panel/order-panel-money-freight-submit";

export function FreightFormBodyParts(props: FreightFormBodyProps) { const { canManageOrderMoney, freightPending, freightError, canSave, showCollection, returnPreview, realizedPreview } = props;
  return (
    <>
      <FreightFormFields {...freightFormBodyFieldProps(props)} />
      <FreightFormPreview returnPreview={returnPreview} realizedPreview={realizedPreview} error={freightError} />
      <FreightFormSubmit canManageOrderMoney={canManageOrderMoney} freightPending={freightPending} canSave={canSave} showCollection={showCollection} />
    </>);
}
