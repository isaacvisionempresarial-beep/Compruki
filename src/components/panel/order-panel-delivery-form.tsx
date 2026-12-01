"use client";

import { useActionState } from "react";
import { saveDeliveryAction } from "@/server/store-actions";
import { initialState } from "@/components/panel/order-panel-shared";
import { DeliveryFields } from "@/components/panel/order-panel-delivery-fields";
import { useDeliveryFormState } from "@/components/panel/use-delivery-form-state";
import type { StoreOrder } from "@/lib/store-order";
import { DeliveryFormFooter } from "@/components/panel/order-panel-delivery-form-footer";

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
      <DeliveryFormFooter
        orderId={order.id}
        previewText={fields.previewText}
        deliveryStateOrderId={deliveryState.orderId}
        deliveryError={deliveryState.error}
        deliveryPending={deliveryPending}
        canSave={fields.canSave}
      />
    </form>
  );
}