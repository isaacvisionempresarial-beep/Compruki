"use client";

import { FormTools } from "@/components/panel/order-panel-shared";

export function InternalNoteFormBodyTools({
  canSave,
  nextNote,
  error,
  notePending,
}: {
  canSave: boolean;
  nextNote: string;
  error: string | null | undefined;
  notePending: boolean;
}) {
  return (
    <>
      {canSave ? (
        <p className="text-sm leading-5 text-ink">
          {nextNote
            ? "Si guardas, solo tú ves esta nota. No sale en el mensaje al cliente ni en el texto para Dropi. El total guardado no cambia."
            : "Si guardas, se quita la nota. Dejas de verla aquí. El total guardado no cambia."}
          {nextNote ? <span className="mt-1 block font-normal whitespace-pre-wrap text-muted">{nextNote}</span> : null}
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {error}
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
    </>
  );
}
