"use client";

import { FormTools } from "@/components/panel/order-panel-shared";

export function FreightFormSubmit({
  canManageOrderMoney,
  freightPending,
  canSave,
  showCollection,
}: {
  canManageOrderMoney: boolean;
  freightPending: boolean;
  canSave: boolean;
  showCollection: boolean;
}) {
  if (!canManageOrderMoney) {
    return (
      <p className="text-sm leading-5 text-muted">Solo el propietario guarda el flete y el recaudo. No cobra.</p>
    );
  }
  return (
    <FormTools>
      <button
        type="submit"
        title="El total guardado no cambia. No es dinero cobrado."
        disabled={freightPending || !canSave}
        className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
          freightPending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
        }`}
      >
        {showCollection ? "Guardar flete y recaudo" : "Guardar flete"}
      </button>
    </FormTools>
  );
}
