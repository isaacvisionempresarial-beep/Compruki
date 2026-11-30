"use client";

import { useActionState, useMemo, useState } from "react";
import { citiesForDepartment, listColombiaDepartments } from "@/lib/colombia-places";
import { dropiHandoffText, validateDelivery, type StoreOrder } from "@/lib/store-order";
import { saveDeliveryAction } from "@/server/store-actions";
import { FormTools, initialState } from "@/components/panel/order-panel-shared";
import { DeliveryFields } from "@/components/panel/order-panel-delivery-fields";

const colombiaDepartments = listColombiaDepartments();

export function DeliveryForm({ order }: { order: StoreOrder }) {
  const [name, setName] = useState(order.customerName);
  const [phone, setPhone] = useState(order.phone);
  const [documentId, setDocumentId] = useState(order.document ?? "");
  const [city, setCity] = useState(order.city);
  const [department, setDepartment] = useState(order.department ?? "");
  const [address, setAddress] = useState(order.address);
  const [reference, setReference] = useState(order.reference);
  const deliveryKey = `${order.customerName}|${order.phone}|${order.document ?? ""}|${order.city}|${order.department ?? ""}|${order.address}|${order.reference}`;
  const [syncedDelivery, setSyncedDelivery] = useState(deliveryKey);
  if (deliveryKey !== syncedDelivery) {
    setSyncedDelivery(deliveryKey);
    setName(order.customerName);
    setPhone(order.phone);
    setDocumentId(order.document ?? "");
    setCity(order.city);
    setDepartment(order.department ?? "");
    setAddress(order.address);
    setReference(order.reference);
  }
  const [deliveryState, deliveryAction, deliveryPending] = useActionState(saveDeliveryAction, initialState);
  const departments = useMemo(() => {
    const listed = [...colombiaDepartments];
    if (department && !listed.includes(department)) listed.unshift(department);
    return listed;
  }, [department]);
  const cities = useMemo(() => {
    const listed = [...citiesForDepartment(department)];
    if (city && !listed.includes(city)) listed.unshift(city);
    return listed;
  }, [department, city]);

  const checked = validateDelivery({
    customerName: name,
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
      ? dropiHandoffText({
          ...order,
          customerName: draft.customerName,
          phone: draft.phone,
          document: draft.document || undefined,
          department: draft.department || undefined,
          city: draft.city,
          address: draft.address,
          reference: draft.reference,
        })
      : null;

  return (
    <form action={deliveryAction} className="mt-3 grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Corrección</p>
      <p className="mt-0.5 text-sm font-semibold">Corregir entrega</p>
      <DeliveryFields
        orderId={order.id}
        name={name}
        phone={phone}
        documentId={documentId}
        department={department}
        city={city}
        address={address}
        reference={reference}
        departments={departments}
        cities={cities}
        setName={setName}
        setPhone={setPhone}
        setDocumentId={setDocumentId}
        setDepartment={setDepartment}
        setCity={setCity}
        setAddress={setAddress}
        setReference={setReference}
        providerRef={order.providerRef}
      />
      {previewText ? (
        <p className="text-sm leading-5 text-ink">
          Si guardas, el texto para Dropi queda así. Dropi no está conectado: no crea el pedido ahí. El total guardado no cambia.
          <span className="mt-1 block whitespace-pre-line font-normal text-muted">{previewText}</span>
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
          disabled={deliveryPending || !canSave}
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
