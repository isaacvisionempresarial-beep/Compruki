"use client";

import { useActionState, useState } from "react";
import { formatCop } from "@/lib/format";
import {
  adoptCatalogCosts,
  catalogCostLines,
  catalogCostMix,
  costDrift,
  costShiftPhrase,
  orderCostCopyNote,
  orderMargin,
  orderRealizedMargin,
  type CostGuide,
  type StoreOrder,
} from "@/lib/store-order";
import { applyCatalogCostAction } from "@/server/store-actions";
import { FormTools, initialState } from "@/components/panel/order-panel-shared";

export function CatalogCostForm({
  order,
  guides,
  canManageOrderMoney,
}: {
  order: StoreOrder;
  guides: CostGuide[];
  canManageOrderMoney: boolean;
}) {
  const [costState, costAction, costPending] = useActionState(applyCatalogCostAction, initialState);
  const adopted = adoptCatalogCosts(order, guides);
  const rows = catalogCostLines(order, guides);
  const mix = catalogCostMix(order.lines, adopted.lines);
  const mixed = mix.filled && mix.replaced;
  const replacing = adopted.mode === "reemplazar";
  if (adopted.mode === "igual" && !adopted.error && rows.length === 0) return null;
  const ready = !adopted.error && adopted.mode !== "igual";
  const canSave = ready;
  const copyNote = orderCostCopyNote(order, guides);
  const preview = ready
    ? {
        beforeEstimated: orderMargin(order),
        estimated: orderMargin({ ...order, lines: adopted.lines }),
        beforeRealized: orderRealizedMargin(order),
        realized: orderRealizedMargin({ ...order, lines: adopted.lines }),
      }
    : null;

  return (
    <form
      action={canManageOrderMoney ? costAction : undefined}
      onSubmit={canManageOrderMoney ? undefined : (event) => event.preventDefault()}
      className="mt-3 grid gap-2 rounded-[10px] border border-line bg-canvas px-3 py-2"
    >
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cifras</p>
      <p className="mt-0.5 text-sm font-semibold">{replacing ? "Costo de la ficha de hoy" : "Costo de la ficha"}</p>
      <ul className="space-y-1 text-sm leading-5">
        {costDrift(order, guides).map((drift) => (
          <li key={`hoy:${drift.sku}`}>
            {drift.title}: hoy {drift.fields.map((field) => `${field.label} ${formatCop(field.current)}`).join(", ")}. Guardado: {drift.fields.map((field) => `${field.label} ${formatCop(field.stored)}`).join(", ")}.
          </li>
        ))}
        {rows.map((row, index) => (
          <li key={`${row.sku}:${index}`}>
            {row.ready
              ? `${row.title}: costo ${formatCop(row.cost)}, envío estimado ${formatCop(row.shipping)}, comisiones estimadas ${formatCop(row.commissions)}.`
              : `${row.title}: la ficha ya no tiene esas cifras.`}
          </li>
        ))}
      </ul>
      <p className="text-sm leading-5 text-muted">
        {mixed
          ? "Estas cifras anotan lo que falta y reemplazan lo que ya no coincide. El precio no cambia. El total guardado no cambia. No es dinero cobrado."
          : replacing
            ? "Estas cifras reemplazan el costo guardado de este pedido. El precio no cambia. El total guardado no cambia. No es dinero cobrado."
            : "El precio de este pedido no cambia. El total guardado no cambia. Siguen siendo cifras estimadas. Al usarlas se anotan en este pedido; no es un guardado vacío."}
      </p>
      {copyNote ? (
        <p className="text-sm leading-5 text-ink">{copyNote}</p>
      ) : preview && preview.estimated !== null ? (
        <p className="text-sm leading-5 text-ink">
          Si las usas, el margen estimado de este pedido {costShiftPhrase(preview.beforeEstimated, preview.estimated)}. No es dinero cobrado. El
          total guardado no cambia.
        </p>
      ) : null}
      {copyNote ? null : order.status === "entregado" && order.collected && ready ? (
        <p className="text-sm leading-5 text-muted">
          Este pedido ya está cobrado.
          {preview && preview.realized !== null
            ? ` Si las usas, la utilidad realizada de este pedido ${costShiftPhrase(preview.beforeRealized, preview.realized)}, con el flete y el recaudo que ya están anotados. El total guardado no cambia.`
            : " Si las usas, la utilidad realizada pasa a contarlas, con el flete y el recaudo que ya están anotados. El total guardado no cambia."}
        </p>
      ) : null}
      {costState.orderId === order.id && costState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {costState.error}
        </p>
      ) : null}
      <p className="text-sm leading-5 text-muted">
        {canManageOrderMoney
          ? canSave
            ? mixed
              ? "Copia lo que falta y reemplaza lo que ya no coincide. El precio y el total guardado no cambian."
              : replacing
                ? "Copia el costo de hoy a este pedido. El precio y el total guardado no cambian."
                : "Copia el costo, el envío y las comisiones de la ficha a este pedido. El total guardado no cambia."
            : "Sin las cifras de la ficha el botón queda bloqueado."
          : "Solo el propietario copia estas cifras. El total guardado no cambia."}
      </p>
      {canManageOrderMoney ? (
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
      ) : null}
    </form>
  );
}
