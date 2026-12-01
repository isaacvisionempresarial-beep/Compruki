"use client";

import { useActionState, useState } from "react";
import type { CustomerOrder } from "@/lib/store-order";
import { correctCustomerDeliveryAction } from "@/server/customer-lookup";
import { deliveryInitial } from "@/components/store/confirmation-shared";
import { ConfirmationDeliveryAddress } from "@/components/store/confirmation-delivery-address";
import { useConfirmationDeliveryDraft } from "@/components/store/confirmation-delivery-state";
import { ConfirmationDeliveryTools } from "@/components/store/confirmation-delivery-tools";

export function CustomerDelivery({ order, token }: { order: CustomerOrder; token: string }) {
  const [state, action, pending] = useActionState(correctCustomerDeliveryAction, deliveryInitial);
  const [customerName, setCustomerName] = useState(order.customerName);
  const [phone, setPhone] = useState(order.phone);
  const [documentId, setDocumentId] = useState(order.document);
  const [department, setDepartment] = useState(order.department);
  const [city, setCity] = useState(order.city);
  const [address, setAddress] = useState(order.address);
  const [reference, setReference] = useState(order.reference);

  const { canSave, previewText } = useConfirmationDeliveryDraft(order, {
    customerName,
    phone,
    documentId,
    department,
    city,
    address,
    reference,
  });

  return (
    <form action={action} className="elevate-1 space-y-2 rounded-[14px] border border-line bg-card px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <input type="hidden" name="token" value={token} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Destino</p>
      <h2 className="mt-0.5 text-sm font-semibold">Entrega</h2>
      <ConfirmationDeliveryAddress
        customerName={customerName}
        setCustomerName={setCustomerName}
        phone={phone}
        setPhone={setPhone}
        documentId={documentId}
        setDocumentId={setDocumentId}
        department={department}
        setDepartment={setDepartment}
        city={city}
        setCity={setCity}
        address={address}
        setAddress={setAddress}
        reference={reference}
        setReference={setReference}
      />
      <ConfirmationDeliveryTools
        pending={pending}
        canSave={canSave}
        error={state.error}
        previewText={previewText}
      />
    </form>
  );
}
