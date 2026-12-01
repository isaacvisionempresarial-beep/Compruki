"use client";

import { useActionState, useState } from "react";
import { type StoreOrder } from "@/lib/store-order";
import type { OrderableProduct } from "@/server/catalog-store";
import { saveOrderLinesAction } from "@/server/store-actions";
import { LinesFormItem } from "@/components/panel/order-panel-lines-form-item";
import { FormTools, initialState } from "@/components/panel/order-panel-shared";
import { linesFormDerived, type LinesFormLine } from "@/components/panel/order-panel-lines-form-derived";

export function LinesForm({
  order,
  products,
  canManageOrderMoney,
}: {
  order: StoreOrder;
  products: OrderableProduct[];
  canManageOrderMoney: boolean;
}) {
  const [lines, setLines] = useState<LinesFormLine[]>(() =>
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

  const { canSave, helpCopy } = linesFormDerived(order, lines, products, canManageOrderMoney, signature);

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
      <p className="text-sm leading-5 text-muted">{helpCopy}</p>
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