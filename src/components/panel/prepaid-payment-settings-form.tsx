"use client";

import { useActionState } from "react";
import type { PrepaidPaymentSettings } from "@/lib/prepaid-payment-types";
import {
  PREPAID_PAYMENT_PERCENT_MAX,
  PREPAID_PAYMENT_PERCENT_MIN,
} from "@/lib/prepaid-payment-types";
import {
  savePrepaidPaymentSettingsAction,
  type PrepaidPaymentSettingsState,
} from "@/server/prepaid-payment-actions";

const initial: PrepaidPaymentSettingsState = { error: null, message: null };

export function PrepaidPaymentSettingsForm({
  settings,
  canEdit,
}: {
  settings: PrepaidPaymentSettings;
  canEdit: boolean;
}) {
  const [state, action, pending] = useActionState(savePrepaidPaymentSettingsAction, initial);
  return (
    <form action={action} className="elevate-1 rounded-[12px] border border-line bg-card p-4">
      <h2 className="text-sm font-semibold">Pago anticipado</h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        Si está activo, en el carrito y en el checkout el comprador puede elegir pagar ahora (Wompi o
        Mercado Pago) con un descuento del {PREPAID_PAYMENT_PERCENT_MIN}%–
        {PREPAID_PAYMENT_PERCENT_MAX}% sobre el precio menos el flete interno, redondeado al mil. Contra
        entrega sigue disponible. El cobro en línea se conecta en una fase siguiente.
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
          Ofrecer pago anticipado en la tienda
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-semibold">Descuento por pagar anticipado (%)</span>
          <input
            name="discountPercent"
            type="number"
            min={PREPAID_PAYMENT_PERCENT_MIN}
            max={PREPAID_PAYMENT_PERCENT_MAX}
            step={1}
            defaultValue={settings.discountPercent}
            disabled={!canEdit}
            className="h-10 rounded-[10px] border border-line bg-canvas px-3"
          />
          <span className="text-[11px] text-muted">
            Sobre precio − flete interno. Rango {PREPAID_PAYMENT_PERCENT_MIN}–
            {PREPAID_PAYMENT_PERCENT_MAX}%.
          </span>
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
        {pending ? "Guardando…" : "Guardar pago anticipado"}
      </button>
    </form>
  );
}
