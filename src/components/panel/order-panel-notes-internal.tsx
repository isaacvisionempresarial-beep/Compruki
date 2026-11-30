"use client";

import { useActionState, useState } from "react";
import type { StoreOrder } from "@/lib/store-order";
import { saveInternalNoteAction } from "@/server/store-actions";
import { FormTools, initialState } from "@/components/panel/order-panel-shared";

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
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Interna</p>
      <label className="text-sm font-semibold" htmlFor={`nota-${order.id}`}>
        Nota interna
        <textarea
          id={`nota-${order.id}`}
         
          name="internalNote"
          rows={3}
          maxLength={280}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="mt-1 min-h-20 w-full rounded-[10px] border border-line bg-card px-3 py-2 text-sm leading-5 font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none"
        />
        <span className="mt-1 block font-normal leading-5 text-muted">
          Solo la ves tú, hasta 280 caracteres. No sale en el mensaje al cliente ni en el texto para Dropi. Vacío: se
          quita. Sin un cambio el botón queda bloqueado. El total guardado no cambia.
        </span>
      </label>
      {canSave ? (
        <p className="text-sm leading-5 text-ink">
          {nextNote
            ? "Si guardas, solo tú ves esta nota. No sale en el mensaje al cliente ni en el texto para Dropi. El total guardado no cambia."
            : "Si guardas, se quita la nota. Dejas de verla aquí. El total guardado no cambia."}
          {nextNote ? <span className="mt-1 block font-normal whitespace-pre-wrap text-muted">{nextNote}</span> : null}
        </p>
      ) : null}
      {noteState.orderId === order.id && noteState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {noteState.error}
        </p>
      ) : null}
      <FormTools>
        <button
          type="submit"
          disabled={notePending || !canSave}
          className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
            notePending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
          }`}
        >
          Guardar nota
        </button>
      </FormTools>
    </form>
  );
}
