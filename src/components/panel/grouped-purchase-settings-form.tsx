"use client";

import { useActionState } from "react";
import type { GroupedPurchaseSettings } from "@/lib/grouped-purchase-types";
import {
  saveGroupedPurchaseSettingsAction,
  type GroupedPurchaseSettingsState,
} from "@/server/grouped-purchase-actions";

const initial: GroupedPurchaseSettingsState = { error: null, message: null };

export function GroupedPurchaseSettingsForm({
  settings,
  canEdit,
}: {
  settings: GroupedPurchaseSettings;
  canEdit: boolean;
}) {
  const [state, action, pending] = useActionState(saveGroupedPurchaseSettingsAction, initial);
  return (
    <form action={action} className="elevate-1 rounded-[12px] border border-line bg-card p-4">
      <h2 className="text-sm font-semibold">Compras agrupadas</h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        Cuando el cliente agrega otro producto del mismo envío, aplica un descuento por cada unidad
        adicional. El valor se muestra en la ficha y en el carrito (sin nombrar al proveedor).
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="enabled"
            defaultChecked={settings.enabled}
            disabled={!canEdit}
            className="h-4 w-4"
          />
          Descuento activo
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-semibold">Descuento por unidad adicional (COP)</span>
          <input
            name="sameShipDiscountCop"
            type="number"
            min={0}
            max={1000000}
            step={100}
            defaultValue={settings.sameShipDiscountCop}
            disabled={!canEdit}
            className="h-10 rounded-[10px] border border-line bg-canvas px-3"
          />
        </label>
      </div>
      {state.error ? (
        <p className="mt-3 text-sm font-semibold text-danger" role="alert">
          {state.error}
        </p>
      ) : null}
      {state.message ? (
        <p className="mt-3 text-sm font-semibold text-accent-strong" role="status">
          {state.message}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={!canEdit || pending}
        className="mt-3 inline-flex h-10 items-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-on-dark disabled:opacity-50"
      >
        {pending ? "Guardando…" : "Guardar compras agrupadas"}
      </button>
    </form>
  );
}
