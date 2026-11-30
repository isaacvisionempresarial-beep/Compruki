"use client";

import { useActionState, useState } from "react";
import { parsePesos } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import {
  adoptCatalogCosts,
  catalogCostLines,
  catalogCostMix,
  collectedWithoutCost,
  costDrift,
  costShiftPhrase,
  orderCostCopyNote,
  orderMargin,
  orderRealizedMargin,
  previewMarginsWithCatalogCosts,
  previewMarginsWithFreight,
  recordedReturnFreight,
  type CostGuide,
  type StoreOrder,
} from "@/lib/store-order";
import { applyCatalogCostAction, saveFreightAction } from "@/server/store-actions";
import { FormTools, freightInput, initialState, moneyInput } from "@/components/panel/order-panel-shared";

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

export function FreightForm({ order, canManageOrderMoney }: { order: StoreOrder; canManageOrderMoney: boolean }) {
  const showShipping = order.status === "entregado";
  const showCollection = order.status === "entregado" && order.collected;
  const showReturn = order.status === "devuelto";
  const [shipping, setShipping] = useState(typeof order.actualShipping === "number" ? String(order.actualShipping) : "");
  const [returning, setReturning] = useState(typeof order.returnFreight === "number" ? String(order.returnFreight) : "");
  const [collection, setCollection] = useState(typeof order.collectionCost === "number" ? String(order.collectionCost) : "");
  const freightKey = `${order.actualShipping ?? ""}|${order.returnFreight ?? ""}|${order.collectionCost ?? ""}`;
  const [syncedFreight, setSyncedFreight] = useState(freightKey);
  if (freightKey !== syncedFreight) {
    setSyncedFreight(freightKey);
    setShipping(typeof order.actualShipping === "number" ? String(order.actualShipping) : "");
    setReturning(typeof order.returnFreight === "number" ? String(order.returnFreight) : "");
    setCollection(typeof order.collectionCost === "number" ? String(order.collectionCost) : "");
  }
  const [freightState, freightAction, freightPending] = useActionState(saveFreightAction, initialState);

  if (!showShipping && !showReturn) return null;

  const withoutCost = collectedWithoutCost(order);
  const returnAmount = parsePesos(returning);
  const currentReturn = typeof order.returnFreight === "number" ? order.returnFreight : null;
  const returnReady = returnAmount !== null && returnAmount <= 5_000_000;
  const canSaveReturn = showReturn && returnReady && returnAmount !== currentReturn;

  const shipAmount = shipping.trim() ? parsePesos(shipping) : null;
  const collectionAmount = collection.trim() ? parsePesos(collection) : null;
  const currentShip = typeof order.actualShipping === "number" ? order.actualShipping : null;
  const currentCollection = typeof order.collectionCost === "number" ? order.collectionCost : null;
  const shipInvalid = Boolean(shipping.trim()) && (shipAmount === null || shipAmount > 5_000_000);
  const collectionInvalid = showCollection && Boolean(collection.trim()) && (collectionAmount === null || collectionAmount > 5_000_000);
  const shipChanged = shipAmount !== currentShip;
  const collectionChanged = showCollection && collectionAmount !== currentCollection;
  const canSaveDelivered = showShipping && !shipInvalid && !collectionInvalid && (shipChanged || collectionChanged);
  const canSave = showReturn ? canSaveReturn : canSaveDelivered;

  const currentRealized = orderRealizedMargin(order);
  const draftFreight =
    showReturn && canSaveReturn
      ? previewMarginsWithFreight(order, { returnFreight: returnAmount })
      : showShipping && canSaveDelivered
        ? previewMarginsWithFreight(order, {
            actualShipping: shipAmount,
            ...(showCollection ? { collectionCost: collectionAmount } : {}),
          })
        : null;
  const returnPreview =
    showReturn && canSaveReturn && returnAmount !== null
      ? `Si anotas, el flete de la devolución resta ${formatCop(returnAmount)} de la utilidad realizada. El total guardado no cambia.`
      : null;
  const realizedPreview =
    showShipping &&
    canSaveDelivered &&
    !withoutCost &&
    draftFreight &&
    draftFreight.realized !== null &&
    draftFreight.realized !== currentRealized
      ? `Si anotas, la utilidad realizada de este pedido queda en ${formatCop(draftFreight.realized)}. El margen estimado no cambia. El total guardado no cambia.`
      : null;

  return (
    <form
      action={canManageOrderMoney ? freightAction : undefined}
      onSubmit={canManageOrderMoney ? undefined : (event) => event.preventDefault()}
      className="mt-3 grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2"
    >
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Dinero</p>
      {showShipping ? (
        <label className="text-sm font-semibold" htmlFor={`flete-${order.id}`}>
          Flete real del envío
          <input
            id={`flete-${order.id}`}
            name="actualShipping"
            inputMode="numeric"
            value={shipping}
            readOnly={!canManageOrderMoney}
            onChange={(event) => setShipping(event.target.value)}
            className={moneyInput(canManageOrderMoney)}
          />
          <span className="mt-1 block font-normal leading-5 text-muted">
            {canManageOrderMoney
              ? withoutCost
                ? "Ya está cobrado. Sin el costo del producto, este flete no entra en la utilidad realizada. El margen estimado no cambia. Sin un cambio válido el botón queda bloqueado. El total guardado no cambia."
                : "Vacío: la utilidad usa el flete estimado. El margen estimado no cambia. Sin un cambio válido el botón queda bloqueado. El total guardado no cambia."
              : "Lo anota el propietario. El margen estimado no cambia. El total guardado no cambia."}
          </span>
        </label>
      ) : (
        <input type="hidden" name="actualShipping" value="" />
      )}
      {showCollection ? (
        <label className="text-sm font-semibold" htmlFor={`recaudo-${order.id}`}>
          Recaudo real
          <input
            id={`recaudo-${order.id}`}
            name="collectionCost"
            inputMode="numeric"
            value={collection}
            readOnly={!canManageOrderMoney}
            onChange={(event) => setCollection(event.target.value)}
            className={moneyInput(canManageOrderMoney)}
          />
          <span className="mt-1 block font-normal leading-5 text-muted">
            {canManageOrderMoney
              ? withoutCost
                ? "Ya está cobrado. Sin el costo del producto, este recaudo no entra en la utilidad realizada. El margen estimado no cambia. El total guardado no cambia."
                : "Lo cobrado por recaudar el contraentrega. Reemplaza las comisiones estimadas en la utilidad. Vacío: siguen las estimadas. El margen estimado no cambia. El total guardado no cambia."
              : "Lo anota el propietario. El margen estimado no cambia. El total guardado no cambia."}
          </span>
        </label>
      ) : null}
      {showReturn ? (
        <label className="text-sm font-semibold" htmlFor={`devolucion-${order.id}`}>
          Flete de la devolución
          <input
            id={`devolucion-${order.id}`}
            name="returnFreight"
            inputMode="numeric"
            value={returning}
            readOnly={!canManageOrderMoney}
            onChange={(event) => setReturning(event.target.value)}
            className={moneyInput(canManageOrderMoney)}
          />
          <span className="mt-1 block font-normal leading-5 text-muted">
            {canManageOrderMoney
              ? canSaveReturn
                ? "Es un gasto. Resta de la utilidad realizada. El total guardado no cambia."
                : returnReady
                  ? "Es el mismo valor ya anotado: el botón queda bloqueado hasta que lo cambies. El total guardado no cambia."
                  : "Vacío no resta nada y no queda decidido: el botón queda bloqueado. Si no hubo flete, anota 0. El total guardado no cambia."
              : "Lo anota el propietario. Vacío no resta. El total guardado no cambia."}
          </span>
        </label>
      ) : (
        <input type="hidden" name="returnFreight" value="" />
      )}
      {returnPreview || realizedPreview ? (
        <p className="text-sm leading-5 text-ink">{returnPreview ?? realizedPreview}</p>
      ) : null}
      {freightState.orderId === order.id && freightState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {freightState.error}
        </p>
      ) : null}
      {canManageOrderMoney ? (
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
      ) : (
        <p className="text-sm leading-5 text-muted">Solo el propietario guarda el flete y el recaudo. No cobra.</p>
      )}
    </form>
  );
}
