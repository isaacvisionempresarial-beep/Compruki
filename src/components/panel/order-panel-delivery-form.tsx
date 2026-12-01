"use client";

import { useActionState } from "react";
import { saveDeliveryAction } from "@/server/store-actions";
import { FormTools, initialState } from "@/components/panel/order-panel-shared";
import { DeliveryFields } from "@/components/panel/order-panel-delivery-fields";
import { useDeliveryFormState } from "@/components/panel/use-delivery-form-state";
import type { StoreOrder } from "@/lib/store-order";

export function DeliveryForm({ order }: { order: StoreOrder }) {
  const fields = useDeliveryFormState(order);
  const [deliveryState, deliveryAction, deliveryPending] = useActionState(saveDeliveryAction, initialState);

  return (
    <form action={deliveryAction} className="mt-3 grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Corrección</p>
      <p className="mt-0.5 text-sm font-semibold">Corregir entrega</p>
      <DeliveryFields
        orderId={order.id}
        name={fields.name}
        phone={fields.phone}
        documentId={fields.documentId}
        department={fields.department}
        city={fields.city}
        address={fields.address}
        reference={fields.reference}
        departments={fields.departments}
        cities={fields.cities}
        setName={fields.setName}
        setPhone={fields.setPhone}
        setDocumentId={fields.setDocumentId}
        setDepartment={fields.setDepartment}
        setCity={fields.setCity}
        setAddress={fields.setAddress}
        setReference={fields.setReference}
        providerRef={order.providerRef}
      />
      {fields.previewText ? (
        <p className="text-sm leading-5 text-ink">
          Si guardas, el texto para Dropi queda así. Dropi no está conectado: no crea el pedido ahí. El total guardado no cambia.
          <span className="mt-1 block whitespace-pre-line font-normal text-muted">{fields.previewText}</span>
        </p>
      ) : null}
      {deliveryState.orderId === order.id && deliveryState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {deliveryState.error}
        </p>
      ) : null}
      <FormTools>
        <button
          type="submit"
          disabled={deliveryPending || !fields.canSave}
          className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
            deliveryPending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
          }`}
        >
          {deliveryPending ? "Guardando…" : "Guardar entrega"}
        </button>
      </FormTools>
    </form>
  );
}