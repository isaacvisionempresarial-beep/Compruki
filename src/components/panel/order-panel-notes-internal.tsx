"use client";

import { useActionState, useState } from "react";
import type { StoreOrder } from "@/lib/store-order";
import { saveInternalNoteAction } from "@/server/store-actions";
import { InternalNoteFormBody } from "@/components/panel/order-panel-notes-internal-body";
import { initialState } from "@/components/panel/order-panel-shared";

export function InternalNoteForm({ order }: { order: StoreOrder }) {
  const [value, setValue] = useState(order.internalNote ?? "");
  const [syncedNote, setSyncedNote] = useState(order.internalNote);
  if (order.internalNote !== syncedNote) {
    setSyncedNote(order.internalNote);
    setValue(order.internalNote ?? "");
  }
  const [noteState, noteAction, notePending] = useActionState(saveInternalNoteAction, initialState);
  const nextNote = value.trim();
  const currentNote = (order.internalNote ?? "").trim();
  const canSave = nextNote.length <= 280 && nextNote !== currentNote;

  return (
    <form action={noteAction} className="grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <InternalNoteFormBody
        orderId={order.id}
        value={value}
        setValue={setValue}
        canSave={canSave}
        nextNote={nextNote}
        error={noteState.orderId === order.id ? noteState.error : null}
        notePending={notePending}
      />
    </form>
  );
}
