"use client";

import { useActionState, useState } from "react";
import { FreightFormFields } from "@/components/panel/order-panel-money-freight-fields";
import {
  freightFormDerived,
  freightFormFlags,
} from "@/components/panel/order-panel-money-freight-derived";
import { type StoreOrder } from "@/lib/store-order";
import { saveFreightAction } from "@/server/store-actions";
import { FormTools, initialState } from "@/components/panel/order-panel-shared";

export function FreightForm({ order, canManageOrderMoney }: { order: StoreOrder; canManageOrderMoney: boolean }) {
  const { showShipping, showCollection, showReturn } = freightFormFlags(order);
  const [shipping, setShipping] = useState(typeof order.actualShipping === "number" ? String(order.actualShipping) : "");
  const [returning, setReturning] = useState(typeof order.returnFreight === "number" ? String(order.returnFreight) : "");
  const [collection, setCollection] = useState(typeof order.collectionCost === "number" ? String(order.collectionCost) : "");
  const freightKey = `${order.actualShipping ?? ""}|${order.returnFreight ?? ""}|${order.collectionCost ?? ""}`;
  const [syncedFreight, setSyncedFreight] = useState(freightKey);
  if (freightKey !== syncedFreight) {
    setSyncedFreight(freightKey);
    setShipping(typeof order.actualShipping === "number" ? String(order.actualShipping) : "");
    setReturning(typeof order.returnFreight === "number" ? String(order.returnFreight) : "");
    setCollection(typeof order.collectionCost === "number" ? String(order.collectionCost) : "");
  }
  const [freightState, freightAction, freightPending] = useActionState(saveFreightAction, initialState);

  if (!showShipping && !showReturn) return null;

  const { withoutCost, canSaveReturn, returnReady, canSave, returnPreview, realizedPreview } = freightFormDerived({
    order,
    showShipping,
    showCollection,
    showReturn,
    shipping,
    returning,
    collection,
  });

  return (
    <form
      action={canManageOrderMoney ? freightAction : undefined}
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
        shipping={shipping}
        setShipping={setShipping}
        collection={collection}
        setCollection={setCollection}
        returning={returning}
        setReturning={setReturning}
      />
      {returnPreview || realizedPreview ? (
        <p className="text-sm leading-5 text-ink">{returnPreview ?? realizedPreview}</p>
      ) : null}
      {freightState.orderId === order.id && freightState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {freightState.error}
        </p>
      ) : null}
      {canManageOrderMoney ? (
        <FormTools>
          <button
            type="submit"
            title="El total guardado no cambia. No es dinero cobrado."
            disabled={freightPending || !canSave}
            className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
              freightPending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
            }`}
          >
            {showCollection ? "Guardar flete y recaudo" : "Guardar flete"}
          </button>
        </FormTools>
      ) : (
        <p className="text-sm leading-5 text-muted">Solo el propietario guarda el flete y el recaudo. No cobra.</p>
      )}
    </form>
  );
}