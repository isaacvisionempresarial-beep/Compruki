"use client";

import { FreightFormBodyParts } from "@/components/panel/order-panel-money-freight-form-parts";
import type { FreightFormBodyProps } from "@/components/panel/order-panel-money-freight-form-props";

export function FreightFormBody(props: FreightFormBodyProps) {
  const { order, canManageOrderMoney, freightAction } = props;

  return (
    <form action={canManageOrderMoney ? freightAction : undefined} onSubmit={canManageOrderMoney ? undefined : (event) => event.preventDefault()} className="mt-3 grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Dinero</p>
      <FreightFormBodyParts {...props} />
    </form>
  );
}
