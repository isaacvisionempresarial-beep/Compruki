"use client";

import { useActionState, useState } from "react";
import { DropiRefFields } from "@/components/panel/dropi-handoff-ref-fields";
import { DropiRefFormTools } from "@/components/panel/dropi-handoff-ref-form-tools";
import { dropiHandoffText, normalizeProviderRef, type StoreOrder } from "@/lib/store-order";
import { saveProviderRefAction, type UpdateOrderState } from "@/server/store-actions";

const initialState: UpdateOrderState = { error: null, orderId: null };

export function DropiRefForm({ order }: { order: StoreOrder }) {
  const [value, setValue] = useState(order.providerRef ?? "");
  const [syncedRef, setSyncedRef] = useState(order.providerRef);
  if (order.providerRef !== syncedRef) {
    setSyncedRef(order.providerRef);
    setValue(order.providerRef ?? "");
  }
  const [refState, refAction, refPending] = useActionState(saveProviderRefAction, initialState);
  const nextRef = normalizeProviderRef(value);
  const currentRef = normalizeProviderRef(order.providerRef ?? "");
  const canSave = Boolean(nextRef) && nextRef !== currentRef;
  const previewText = canSave ? dropiHandoffText({ ...order, providerRef: nextRef }) : null;
  const wouldUnlockPrepare = canSave && order.status === "confirmado" && !currentRef;

  return (
    <form action={refAction} className="mt-3 grid gap-3">
      <DropiRefFields order={order} value={value} onChange={setValue} canSave={canSave} />
      {previewText ? (
        <p className="text-sm leading-5 text-ink">
          Si anotas, el texto para Dropi queda así. Dropi no está conectado: no crea el pedido ahí. El total guardado no
          cambia.
          {wouldUnlockPrepare
            ? " Con ese número el pedido queda listo para Pasar a preparación. Anotarlo no lo envía."
            : ""}
          <span className="mt-1 block whitespace-pre-line font-normal text-muted">{previewText}</span>
        </p>
      ) : null}
      {refState.orderId === order.id && refState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {refState.error}
        </p>
      ) : null}
      <DropiRefFormTools order={order} refPending={refPending} canSave={canSave} />
    </form>
  );
}
