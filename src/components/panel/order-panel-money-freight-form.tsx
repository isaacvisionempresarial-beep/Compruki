"use client";

import { FreightFormFields } from "@/components/panel/order-panel-money-freight-fields";
import { freightFormBodyFieldProps, type FreightFormBodyProps } from "@/components/panel/order-panel-money-freight-form-props";
import { FreightFormPreview } from "@/components/panel/order-panel-money-freight-preview";
import { FreightFormSubmit } from "@/components/panel/order-panel-money-freight-submit";

export function FreightFormBody(props: FreightFormBodyProps) {
  const { order, canManageOrderMoney, freightAction, showCollection, canSave, returnPreview, realizedPreview, freightPending, freightError } = props;

  return (
    <form
      action={canManageOrderMoney ? freightAction : undefined}
      onSubmit={canManageOrderMoney ? undefined : (event) => event.preventDefault()}
      className="mt-3 grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2"
    >
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Dinero</p>
      <FreightFormFields {...freightFormBodyFieldProps(props)} />
      <FreightFormPreview returnPreview={returnPreview} realizedPreview={realizedPreview} error={freightError} />
      <FreightFormSubmit
        canManageOrderMoney={canManageOrderMoney}
        freightPending={freightPending}
        canSave={canSave}
        showCollection={showCollection}
      />
    </form>
  );
}