"use client";

import { DropiRefFields } from "@/components/panel/dropi-handoff-ref-fields";
import { DropiRefFormPreview } from "@/components/panel/dropi-handoff-ref-form-preview";
import { DropiRefFormTools } from "@/components/panel/dropi-handoff-ref-form-tools";
import { useDropiRefFormState } from "@/components/panel/use-dropi-ref-form-state";
import type { StoreOrder } from "@/lib/store-order";

export function DropiRefForm({ order }: { order: StoreOrder }) {
  const { value, setValue, canSave, previewText, wouldUnlockPrepare, refState, refAction, refPending } = useDropiRefFormState(order);
  return (
    <form action={refAction} className="mt-3 grid gap-3">
      <DropiRefFields order={order} value={value} onChange={setValue} canSave={canSave} />
      <DropiRefFormPreview previewText={previewText} wouldUnlockPrepare={wouldUnlockPrepare} />
      {refState.orderId === order.id && refState.error ? <p role="alert" className="text-sm font-semibold text-danger">{refState.error}</p> : null}
      <DropiRefFormTools order={order} refPending={refPending} canSave={canSave} />
    </form>
  );
}
