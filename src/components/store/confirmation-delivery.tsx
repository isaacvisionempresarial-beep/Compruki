"use client";

import { useActionState, useState } from "react";
import { customerDeliveryPreviewText, validateDelivery, type CustomerOrder } from "@/lib/store-order";
import { correctCustomerDeliveryAction } from "@/server/customer-lookup";
import { deliveryInitial } from "@/components/store/confirmation-shared";
import { ConfirmationDeliveryAddress } from "@/components/store/confirmation-delivery-address";

export function CustomerDelivery({ order, token }: { order: CustomerOrder; token: string }) {
  const [state, action, pending] = useActionState(correctCustomerDeliveryAction, deliveryInitial);
  const [customerName, setCustomerName] = useState(order.customerName);
  const [phone, setPhone] = useState(order.phone);
  const [documentId, setDocumentId] = useState(order.document);
  const [department, setDepartment] = useState(order.department);
  const [city, setCity] = useState(order.city);
  const [address, setAddress] = useState(order.address);
  const [reference, setReference] = useState(order.reference);

  const checked = validateDelivery({
    customerName,
    phone,
    city,
    department,
    address,
    reference,
    document: documentId,
  });
  const draft = checked.value;
  const unchanged =
    Boolean(draft) &&
    draft!.customerName === order.customerName &&
    draft!.phone === order.phone &&
    draft!.city === order.city &&
    draft!.department === (order.department ?? "") &&
    draft!.address === order.address &&
    draft!.reference === order.reference &&
    draft!.document === (order.document ?? "");
  const canSave = Boolean(draft) && !unchanged;
  const previewText =
    canSave && draft
      ? customerDeliveryPreviewText({
          number: order.number,
          customerName: draft.customerName,
          phone: draft.phone,
          document: draft.document || undefined,
          department: draft.department || undefined,
          city: draft.city,
          address: draft.address,
          reference: draft.reference,
          lines: order.lines,
          total: order.total,
        })
      : null;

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
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pago</p>
      <p className="mt-0.5 text-sm font-semibold">Pago contra entrega</p>
      <p className="mt-0.5 text-xs leading-5 text-muted">Guardar la entrega no cobra. El total guardado no cambia. Pagas al recibir.</p>
      {previewText ? (
        <details>
          <summary className="cursor-pointer">
            <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
            <span className="mt-0.5 block text-sm font-semibold text-muted">Vista previa al guardar</span>
          </summary>
          <p className="mt-1 text-xs leading-5 text-muted"> El total guardado no cambia.</p>
          <p className="mt-2 text-sm leading-5 whitespace-pre-line text-muted">{previewText}</p>
        </details>
      ) : null}
      {state.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {state.error}
        </p>
      ) : null}
      <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="submit"
          title="Guardar la entrega no cobra. El total guardado no cambia."
          disabled={pending || !canSave}
          className={`inline-flex h-9 scroll-mb-24 items-center justify-center rounded-[10px] bg-accent px-3 text-sm font-extrabold text-primary-dark ${
            pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
          }`}
        >
          {pending ? "Guardando…" : "Guardar entrega"}
        </button>
      </nav>
    </form>
  );
}