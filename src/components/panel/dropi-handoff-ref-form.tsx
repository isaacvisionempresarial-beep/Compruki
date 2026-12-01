"use client";

import { useActionState, useState } from "react";
import { DropiRefFields } from "@/components/panel/dropi-handoff-ref-fields";
import { DropiRefFormPreview } from "@/components/panel/dropi-handoff-ref-form-preview";
import { DropiRefFormTools } from "@/components/panel/dropi-handoff-ref-form-tools";
import { dropiHandoffText, normalizeProviderRef, type StoreOrder } from "@/lib/store-order";
import { saveProviderRefAction, type UpdateOrderState } from "@/server/store-actions";

const initialState: UpdateOrderState = { error: null, orderId: null };

export function DropiRefForm({ order }: { order: StoreOrder }) {
  const [value, setValue] = useState(order.providerRef ?? ""); const [syncedRef, setSyncedRef] = useState(order.providerRef);
  if (order.providerRef !== syncedRef) { setSyncedRef(order.providerRef); setValue(order.providerRef ?? ""); }
  const [refState, refAction, refPending] = useActionState(saveProviderRefAction, initialState);
  const nextRef = normalizeProviderRef(value); const currentRef = normalizeProviderRef(order.providerRef ?? "");
  const canSave = Boolean(nextRef) && nextRef !== currentRef; const previewText = canSave ? dropiHandoffText({ ...order, providerRef: nextRef }) : null;
  const wouldUnlockPrepare = canSave && order.status === "confirmado" && !currentRef;
  return (
    <form action={refAction} className="mt-3 grid gap-3">
      <DropiRefFields order={order} value={value} onChange={setValue} canSave={canSave} />
      <DropiRefFormPreview previewText={previewText} wouldUnlockPrepare={wouldUnlockPrepare} />
      {refState.orderId === order.id && refState.error ? <p role="alert" className="text-sm font-semibold text-danger">{refState.error}</p> : null}
      <DropiRefFormTools order={order} refPending={refPending} canSave={canSave} />
    </form>
  );
}
