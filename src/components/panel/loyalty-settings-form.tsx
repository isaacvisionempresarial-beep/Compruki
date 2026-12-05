"use client";
import { useActionState } from "react";
import type { LoyaltySettings } from "@/lib/loyalty-types";
import { saveLoyaltySettingsAction, type LoyaltySettingsState } from "@/server/loyalty-actions";

const initial: LoyaltySettingsState = { error: null, message: null };

export function LoyaltySettingsForm({ settings, canEdit }: { settings: LoyaltySettings; canEdit: boolean }) {
  const [state, action, pending] = useActionState(saveLoyaltySettingsAction, initial);
  return (
    <form action={action} className="elevate-1 rounded-[12px] border border-line bg-card p-4">
      <h2 className="text-sm font-semibold">Puntos de clientes</h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        Se ganan solo en pedidos <strong>entregados y cobrados</strong>. La base es el valor del producto
        (sin flete interno ni costo). En devolución o al quitar cobro se revierten. Se pueden canjear en compras nuevas.
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="enabled" defaultChecked={settings.enabled} disabled={!canEdit} className="h-4 w-4" />
          Programa activo
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="excludeShipping" defaultChecked={settings.excludeShipping} disabled={!canEdit} className="h-4 w-4" />
          Restar flete interno del precio al puntuar
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-semibold">Puntos por cada $1.000 COP</span>
          <input name="pointsPer1000Cop" type="number" min={0} max={100000} defaultValue={settings.pointsPer1000Cop} disabled={!canEdit} className="h-10 rounded-[10px] border border-line bg-canvas px-3" />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-semibold">COP por punto al canjear</span>
          <input name="copPerPoint" type="number" min={1} max={100000} defaultValue={settings.copPerPoint} disabled={!canEdit} className="h-10 rounded-[10px] border border-line bg-canvas px-3" />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-semibold">Mínimo para canjear</span>
          <input name="minRedeemPoints" type="number" min={0} max={1000000} defaultValue={settings.minRedeemPoints} disabled={!canEdit} className="h-10 rounded-[10px] border border-line bg-canvas px-3" />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-semibold">Tope de canje (% del pedido)</span>
          <input name="maxRedeemPercent" type="number" min={0} max={100} defaultValue={settings.maxRedeemPercent} disabled={!canEdit} className="h-10 rounded-[10px] border border-line bg-canvas px-3" />
        </label>
      </div>
      {state.error ? <p className="mt-3 text-sm font-semibold text-danger" role="alert">{state.error}</p> : null}
      {state.message ? <p className="mt-3 text-sm font-semibold text-accent-strong" role="status">{state.message}</p> : null}
      <button type="submit" disabled={!canEdit || pending} className="mt-3 inline-flex h-10 items-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-on-dark disabled:opacity-50">
        {pending ? "Guardando…" : "Guardar puntos"}
      </button>
    </form>
  );
}
