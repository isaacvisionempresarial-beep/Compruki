"use client";

import { InternalNoteFormBodyTools } from "@/components/panel/order-panel-notes-internal-body-tools";

export function InternalNoteFormBody({
  orderId,
  value,
  setValue,
  canSave,
  nextNote,
  error,
  notePending,
}: {
  orderId: string;
  value: string;
  setValue: (value: string) => void;
  canSave: boolean;
  nextNote: string;
  error: string | null | undefined;
  notePending: boolean;
}) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Interna</p>
      <label className="text-sm font-semibold" htmlFor={`nota-${orderId}`}>
        Nota interna
        <textarea
          id={`nota-${orderId}`}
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
      <InternalNoteFormBodyTools canSave={canSave} nextNote={nextNote} error={error} notePending={notePending} />
    </>
  );
}
