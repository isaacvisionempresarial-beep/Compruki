"use client";

import { FreightFormFields } from "@/components/panel/order-panel-money-freight-fields";
import { freightFormDerived } from "@/components/panel/order-panel-money-freight-derived";
import { FreightFormSubmit } from "@/components/panel/order-panel-money-freight-submit";
import { useFreightFormState } from "@/components/panel/use-order-panel-money-freight-state";
import { type StoreOrder } from "@/lib/store-order";

export function FreightForm({ order, canManageOrderMoney }: { order: StoreOrder; canManageOrderMoney: boolean }) {
  const state = useFreightFormState(order);
  const { showShipping, showCollection, showReturn } = state;

  if (!showShipping && !showReturn) return null;

  const { withoutCost, canSaveReturn, returnReady, canSave, returnPreview, realizedPreview } = freightFormDerived({
    order,
    showShipping,
    showCollection,
    showReturn,
    shipping: state.shipping,
    returning: state.returning,
    collection: state.collection,
  });

  return (
    <form
      action={canManageOrderMoney ? state.freightAction : undefined}
      onSubmit={canManageOrderMoney ? undefined : (event) => event.preventDefault()}
      className="mt-3 grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2"
    >
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Dinero</p>
      <FreightFormFields
        order={order}
        showShipping={showShipping}
        showCollection={showCollection}
        showReturn={showReturn}
        canManageOrderMoney={canManageOrderMoney}
        withoutCost={withoutCost}
        canSaveReturn={canSaveReturn}
        returnReady={returnReady}
        shipping={state.shipping}
        setShipping={state.setShipping}
        collection={state.collection}
        setCollection={state.setCollection}
        returning={state.returning}
        setReturning={state.setReturning}
      />
      {returnPreview || realizedPreview ? (
        <p className="text-sm leading-5 text-ink">{returnPreview ?? realizedPreview}</p>
      ) : null}
      {state.freightState.orderId === order.id && state.freightState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {state.freightState.error}
        </p>
      ) : null}
      <FreightFormSubmit
        canManageOrderMoney={canManageOrderMoney}
        freightPending={state.freightPending}
        canSave={canSave}
        showCollection={showCollection}
      />
    </form>
  );
}
