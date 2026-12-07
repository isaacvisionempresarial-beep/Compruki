"use client";

import { useActionState, useState } from "react";
import type { GroupedPurchaseSettings } from "@/lib/grouped-purchase-types";
import {
  GROUPED_PURCHASE_PERCENT_MAX,
  GROUPED_PURCHASE_PERCENT_MIN,
} from "@/lib/grouped-purchase-types";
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
  const [mode, setMode] = useState(settings.mode);
  return (
    <form action={action} className="elevate-1 rounded-[12px] border border-line bg-card p-4">
      <h2 className="text-sm font-semibold">Compras agrupadas</h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        Si hay 2 o más unidades del mismo envío: el valor fijo descuenta por cada unidad adicional;
        el porcentaje (5%–10%) aplica al precio menos el flete interno de todos esos productos y se
        redondea al mil más cercano. Los agentes y el bot usan este parámetro (sin nombrar al
        proveedor).
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="flex items-center gap-2 text-sm sm:col-span-2">
          <input
            type="checkbox"
            name="enabled"
            defaultChecked={settings.enabled}
            disabled={!canEdit}
            className="h-4 w-4"
          />
          Descuento activo
        </label>
        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-semibold">Tipo de descuento</legend>
          <div className="mt-1 flex flex-wrap gap-4 text-sm">
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="mode"
                value="fixed"
                checked={mode === "fixed"}
                disabled={!canEdit}
                onChange={() => setMode("fixed")}
              />
              Valor fijo (COP)
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="mode"
                value="percent"
                checked={mode === "percent"}
                disabled={!canEdit}
                onChange={() => setMode("percent")}
              />
              Porcentaje (5%–10%)
            </label>
          </div>
        </fieldset>
        {mode === "fixed" ? (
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
        ) : (
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-semibold">Porcentaje sobre los productos del mismo envío</span>
            <input
              name="sameShipDiscountPercent"
              type="number"
              min={GROUPED_PURCHASE_PERCENT_MIN}
              max={GROUPED_PURCHASE_PERCENT_MAX}
              step={1}
              defaultValue={settings.sameShipDiscountPercent}
              disabled={!canEdit}
              className="h-10 rounded-[10px] border border-line bg-canvas px-3"
            />
            <span className="text-[11px] text-muted">
              Sobre precio − flete interno − costo proveedor. Rango {GROUPED_PURCHASE_PERCENT_MIN}–
              {GROUPED_PURCHASE_PERCENT_MAX}%.
            </span>
          </label>
        )}
        {mode === "fixed" ? (
          <input type="hidden" name="sameShipDiscountPercent" value={settings.sameShipDiscountPercent} />
        ) : (
          <input type="hidden" name="sameShipDiscountCop" value={settings.sameShipDiscountCop} />
        )}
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
