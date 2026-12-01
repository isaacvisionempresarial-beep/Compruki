"use client";

import { FormTools } from "@/components/panel/order-panel-shared";

export function CatalogCostFormTools({
  canManageOrderMoney,
  canSave,
  costPending,
  mixed,
  replacing,
}: {
  canManageOrderMoney: boolean;
  canSave: boolean;
  costPending: boolean;
  mixed: boolean;
  replacing: boolean;
}) {
  if (!canManageOrderMoney) return null;

  return (
    <FormTools>
      <button
        type="submit"
        title="El total guardado no cambia. No es dinero cobrado."
        disabled={costPending || !canSave}
        className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
          costPending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
        }`}
      >
        {costPending ? "Guardando…" : mixed ? "Anotar y usar las cifras de hoy" : replacing ? "Usar las cifras de hoy" : "Usar las cifras de la ficha"}
      </button>
    </FormTools>
  );
}
