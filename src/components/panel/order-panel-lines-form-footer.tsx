"use client";

import { FormTools } from "@/components/panel/order-panel-shared";

export function LinesFormFooter({
  helpCopy,
  error,
  linesPending,
  canSave,
}: {
  helpCopy: string;
  error: string | null;
  linesPending: boolean;
  canSave: boolean;
}) {
  return (
    <>
      <p className="text-sm leading-5 text-muted">{helpCopy}</p>
      {error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {error}
        </p>
      ) : null}
      <FormTools>
        <button
          type="submit"
          title="Guardarlas puede cambiar el total guardado. No es dinero cobrado."
          disabled={linesPending || !canSave}
          className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
            linesPending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
          }`}
        >
          Guardar productos
        </button>
      </FormTools>
      <p className="text-xs leading-5 text-muted">
        Guardar no es dinero cobrado. Si cambia la cantidad o quitas un producto, el total guardado sí puede cambiar.
      </p>
    </>
  );
}
