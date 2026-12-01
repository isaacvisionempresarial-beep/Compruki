"use client";

import { FormTools } from "@/components/panel/order-panel-shared";

export function OrderPanelNotesReasonSubmit({
  pending,
  canSave,
}: {
  pending: boolean;
  canSave: boolean;
}) {
  return (
    <FormTools>
      <button
        type="submit"
        disabled={pending || !canSave}
        className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
          pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
        }`}
      >
        {pending ? "Guardando…" : "Guardar motivo"}
      </button>
    </FormTools>
  );
}