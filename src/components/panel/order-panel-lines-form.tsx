"use client";

import { useActionState, useState } from "react";
import { formatCop } from "@/lib/format";
import { orderMargin, type StoreOrder } from "@/lib/store-order";
import type { OrderableProduct } from "@/server/catalog-store";
import { saveOrderLinesAction } from "@/server/store-actions";
import { LinesFormItem, linesFormSizeHold } from "@/components/panel/order-panel-lines-form-item";
import { FormTools, initialState } from "@/components/panel/order-panel-shared";

export function LinesForm({
  order,
  products,
  canManageOrderMoney,
}: {
  order: StoreOrder;
  products: OrderableProduct[];
  canManageOrderMoney: boolean;
}) {
  const [lines, setLines] = useState(() =>
    order.lines.map((line) => ({ ...line, sourceVariant: line.variant ?? "", quantity: String(line.quantity) })),
  );
  const [linesState, linesAction, linesPending] = useActionState(saveOrderLinesAction, initialState);
  const [choiceEpoch, setChoiceEpoch] = useState(0);
  const signature = order.lines.map((line) => `${line.sku}:${line.variant ?? ""}:${line.sizeKind ?? ""}:${line.quantity}`).join("|");
  const [syncedSignature, setSyncedSignature] = useState(signature);
  if (signature !== syncedSignature) {
    setSyncedSignature(signature);
    setLines(order.lines.map((line) => ({ ...line, sourceVariant: line.variant ?? "", quantity: String(line.quantity) })));
  }
  const errorToken = linesState.orderId === order.id && linesState.error ? String(linesState.error) : "";
  const [syncedError, setSyncedError] = useState(errorToken);
  if (errorToken !== syncedError) {
    setSyncedError(errorToken);
    if (errorToken) setChoiceEpoch((value) => value + 1);
  }

  const preview = lines.reduce((sum, line) => {
    const quantity = Number(line.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 5) return Number.NaN;
    return sum + line.unitPrice * quantity;
  }, 0);
  const sizeHold = linesFormSizeHold(lines, products);
  const draftSignature = lines
    .map((line) => `${line.sku}:${line.variant ?? ""}:${line.sizeKind ?? ""}:${line.quantity}`)
    .join("|");
  const unchanged = draftSignature === signature;
  const moneyTouched =
    lines.length !== order.lines.length ||
    lines.some((line) => {
      const previous = order.lines.find((item) => item.sku === line.sku && (item.variant ?? "") === line.sourceVariant);
      return previous !== undefined && String(previous.quantity) !== line.quantity.trim();
    });
  const canSave = !sizeHold && !unchanged && Number.isFinite(preview) && (canManageOrderMoney || !moneyTouched);
  const quantityInvalid = !Number.isFinite(preview);
  const draftLines = Number.isFinite(preview)
    ? lines.map((line) => ({
        sku: line.sku,
        title: line.title,
        unitPrice: line.unitPrice,
        quantity: Number(line.quantity),
        variant: line.variant,
        ...(line.sizeKind ? { sizeKind: line.sizeKind } : {}),
        ...(typeof line.unitCost === "number" ? { unitCost: line.unitCost } : {}),
        ...(typeof line.unitShipping === "number" ? { unitShipping: line.unitShipping } : {}),
        ...(typeof line.unitCommissions === "number" ? { unitCommissions: line.unitCommissions } : {}),
      }))
    : null;
  const marginDraft = draftLines && !sizeHold ? orderMargin({ lines: draftLines }) : null;
  const currentMargin = orderMargin(order);

  return (
    <form action={linesAction} className="mt-3 grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <input
        type="hidden"
        name="lines"
        value={JSON.stringify(
          lines.map((line) => ({
            sku: line.sku,
            variant: line.sourceVariant,
            nextVariant: line.variant ?? "",
            quantity: Number(line.quantity),
          })),
        )}
      />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Líneas</p>
      <p className="mt-0.5 text-sm font-semibold">Productos del pedido</p>
      <ul className="mt-2 grid gap-3">
        {lines.map((line, index) => (
          <LinesFormItem
            key={`${line.sku}:${line.sourceVariant}:${index}`}
            line={line}
            index={index}
            orderId={order.id}
            products={products}
            lines={lines}
            setLines={setLines}
            canManageOrderMoney={canManageOrderMoney}
            choiceEpoch={choiceEpoch}
          />
        ))}
      </ul>
      <p className="text-sm leading-5 text-muted">
        De 1 a 5 por producto. Ese precio es el guardado en el pedido: la talla, el tamaño y un cambio posterior de la
        ficha no lo reescriben. No es dinero cobrado. Si tiene tallas o tamaños, eliges uno antes de guardar. Sin eso el
        botón queda bloqueado y el pedido no se confirma. Sin un cambio el botón queda bloqueado. Para anular el pedido
        completo, usa Cancelar. Guardar aquí no cambia nada en Dropi.
        {canManageOrderMoney ? "" : " La cantidad y quitar un producto los guarda el propietario. La talla o el tamaño sí."}
        {quantityInvalid ? " Vacío, cero o más de 5 no se guarda: el botón queda bloqueado." : ""}
        {Number.isFinite(preview) && preview !== order.total
          ? ` Al guardar, el total de productos queda en ${formatCop(preview)}.`
          : Number.isFinite(preview) && !unchanged
            ? " Al guardar, el total no cambia."
            : ""}
        {marginDraft !== null && marginDraft !== currentMargin
          ? ` Al guardar, el margen estimado queda en ${formatCop(marginDraft)}. No es dinero cobrado.`
          : !unchanged && preview === order.total && marginDraft === currentMargin
            ? " El margen estimado no cambia."
            : ""}
      </p>
      {linesState.orderId === order.id && linesState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {linesState.error}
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
    </form>
  );
}