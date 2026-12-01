"use client";

import { freightFormDerived } from "@/components/panel/order-panel-money-freight-derived";
import { FreightFormBody } from "@/components/panel/order-panel-money-freight-form";
import { useFreightFormState } from "@/components/panel/use-order-panel-money-freight-state";
import type { FreightFormProps } from "@/components/panel/order-panel-money-freight-props";

export function FreightForm({ order, canManageOrderMoney }: FreightFormProps) {
  const state = useFreightFormState(order);
  const { showShipping, showCollection, showReturn } = state;

  if (!showShipping && !showReturn) return null;

  const derived = freightFormDerived({
    order,
    showShipping,
    showCollection,
    showReturn,
    shipping: state.shipping,
    returning: state.returning,
    collection: state.collection,
  });

  return (
    <FreightFormBody
      order={order}
      canManageOrderMoney={canManageOrderMoney}
      freightAction={state.freightAction}
      showShipping={showShipping}
      showCollection={showCollection}
      showReturn={showReturn}
      freightError={state.freightState.orderId === order.id ? state.freightState.error : null}
      freightPending={state.freightPending}
      {...derived}
      shipping={state.shipping}
      setShipping={state.setShipping}
      collection={state.collection}
      setCollection={state.setCollection}
      returning={state.returning}
      setReturning={state.setReturning}
    />
  );
}