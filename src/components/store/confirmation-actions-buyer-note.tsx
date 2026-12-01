"use client";

import { useActionState, useState } from "react";
import { validateBuyerNote } from "@/lib/store-order";
import { saveBuyerNoteAction } from "@/server/customer-lookup";
import { noteInitial } from "@/components/store/confirmation-shared";
import { CustomerBuyerNoteTools } from "@/components/store/confirmation-actions-buyer-note-tools";
import { CustomerBuyerNotePreview } from "@/components/store/confirmation-actions-buyer-note-preview";
import { CustomerBuyerNoteFields } from "@/components/store/confirmation-actions-buyer-note-fields";

export function CustomerBuyerNote({ orderId, token, note }: { orderId: string; token: string; note: string }) {
  const [state, action, pending] = useActionState(saveBuyerNoteAction, noteInitial), [value, setValue] = useState(note);
  const checked = validateBuyerNote(value), next = checked.value ?? "", canSave = !checked.error && next !== (validateBuyerNote(note).value ?? "");

  return (
    <form action={action} className="rounded-[10px] border border-line bg-canvas px-3 py-2">
      <CustomerBuyerNoteFields orderId={orderId} token={token} value={value} setValue={setValue} />
      {canSave ? <CustomerBuyerNotePreview next={next} /> : null}
      <CustomerBuyerNoteTools pending={pending} canSave={canSave} error={state.error} />
    </form>
  );
}
