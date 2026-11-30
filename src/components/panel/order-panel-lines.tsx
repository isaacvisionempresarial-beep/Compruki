"use client";

import { useActionState, useState } from "react";
import { parsePesos, sizeChoiceLabel, variantFits } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import { lineName, orderMargin, type StoreOrder } from "@/lib/store-order";
import type { OrderableProduct } from "@/server/catalog-store";
import { addOrderLineAction, saveOrderLinesAction } from "@/server/store-actions";
import { FormTools, freightInput, initialState, moneyInput } from "@/components/panel/order-panel-shared";

export function AddProductForm({ order, products }: { order: StoreOrder; products: OrderableProduct[] }) {
  const [sku, setSku] = useState("");
  const [variant, setVariant] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [addState, addAction, addPending] = useActionState(addOrderLineAction, initialState);
  const chosen = products.find((product) => product.sku === sku);
  const nextVariant = chosen && chosen.variants.length > 0 ? variant.trim() : "";
  const needsChoice = Boolean(chosen && chosen.variants.length > 0 && !nextVariant);
  const qty = Number(quantity);
  const quantityReady = Number.isInteger(qty) && qty >= 1 && qty <= 5;
  const alreadyOnOrder = Boolean(
    chosen && order.lines.some((line) => line.sku === chosen.sku && (line.variant ?? "") === nextVariant),
  );
  const canAdd = Boolean(sku) && !needsChoice && quantityReady && !alreadyOnOrder;
  const preview = canAdd && chosen ? order.total + chosen.price * qty : null;

  if (products.length === 0) {
    return (
      <div className="mt-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
        <p className="mt-0.5 text-sm text-muted">No hay productos publicados y disponibles para agregar. No cobra. El total guardado no cambia.</p>
      </div>
    );
  }

  return (
    <form action={addAction} className="mt-3 grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <input type="hidden" name="variant" value={nextVariant} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Alta</p>
      <label className="text-sm font-semibold" htmlFor={`agregar-${order.id}`}>
        Agregar producto
        <select
          id={`agregar-${order.id}`}
          title="Elegirlo no agrega el producto ni cobra."
          name="sku"
          value={sku}
          onChange={(event) => {
            setSku(event.target.value);
            setVariant("");
          }}
          className={freightInput}
        >
          <option value="">Elige un producto</option>
          {products.map((product) => (
            <option key={product.sku} value={product.sku}>
              {product.title} · precio de la ficha {formatCop(product.price)}
            </option>
          ))}
        </select>
      </label>
      {chosen && chosen.variants.length > 0 ? (
        <label className="text-sm font-semibold" htmlFor={`variante-${order.id}`}>
          {chosen.sizeKind === "tamano" ? "Tamaño" : "Talla"}
          <select
            id={`variante-${order.id}`}
            title={chosen.sizeKind === "tamano" ? "Elegirlo no agrega el producto ni cobra." : "Elegirla no agrega el producto ni cobra."}
            value={variant}
            onChange={(event) => setVariant(event.target.value)}
            className={freightInput}
          >
            <option value="">{chosen.sizeKind === "tamano" ? "Elige el tamaño" : "Elige la talla"}</option>
            {chosen.variants.map((name) => (
              <option key={name} value={name}>
                {chosen.sizeKind === "tamano" ? `Tamaño ${name}` : `Talla ${name}`}
              </option>
            ))}
          </select>
          <span className="mt-1 block font-normal leading-5 text-muted">
            Sin esta elección no se agrega. El servidor también lo rechaza.
          </span>
        </label>
      ) : null}
      <label className="text-sm font-semibold" htmlFor={`agregar-cantidad-${order.id}`}>
        Cantidad
        <input
          id={`agregar-cantidad-${order.id}`}
          title="Escribirla no agrega el producto ni cobra."
          name="quantity"
          inputMode="numeric"
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
          className={freightInput}
        />
        <span className="mt-1 block font-normal leading-5 text-muted">
          De 1 a 5. Se copia el precio de la ficha de hoy a este pedido. No cambia el catálogo. Si ya está en el pedido, cambia la cantidad, la talla o el tamaño
          de arriba. Sin producto, talla o cantidad válida el botón queda bloqueado. Guardar aquí no cambia nada en
          Dropi. No es dinero cobrado.
          {quantityReady ? "" : " Vacío, cero o más de 5 no se agrega: el botón queda bloqueado."}
          {alreadyOnOrder ? " Ese producto ya está en el pedido: el botón queda bloqueado." : ""}
          {preview !== null ? ` Al agregar, el total de productos queda en ${formatCop(preview)}.` : ""}
        </span>
      </label>
      {addState.orderId === order.id && addState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {addState.error}
        </p>
      ) : null}
      <FormTools>
        <button
          type="submit"
          title="Agregarlo puede cambiar el total guardado. No es dinero cobrado."
          disabled={addPending || !canAdd}
          className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
            addPending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
          }`}
        >
          Agregar producto
        </button>
      </FormTools>
    </form>
  );
}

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
  const sizeHold = lines.some((line) => {
    const product = products.find((item) => item.sku === line.sku);
    return Boolean(product?.sizeKind && product.variants.length > 0 && !variantFits(product.variants, line.variant ?? ""));
  });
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
        {lines.map((line, index) => {
          const product = products.find((item) => item.sku === line.sku);
          const sized = Boolean(product?.sizeKind && product.variants.length > 0);
          return (
            <li key={`${line.sku}:${line.sourceVariant}:${index}`} className="grid gap-2">
              <p className="text-sm">
                {lineName(line)}
                <span className="mt-1 block text-muted">Precio guardado {formatCop(line.unitPrice)} cada uno. No es dinero cobrado.</span>
              </p>
              {sized && product?.sizeKind ? (
                <label className="text-sm font-semibold" htmlFor={`talla-${order.id}-${index}`}>
                  {product.sizeKind === "tamano" ? "Tamaño" : "Talla"}
                  <select
                    id={`talla-${order.id}-${index}`}
                    title={product.sizeKind === "tamano" ? "Elegirlo no cambia el precio guardado de la línea." : "Elegirla no cambia el precio guardado de la línea."}
                    key={`${choiceEpoch}:${line.sourceVariant}:${line.variant ?? ""}`}
                    value={line.variant ?? ""}
                    onChange={(event) =>
                      setLines((current) =>
                        current.map((item, position) =>
                          position === index
                            ? {
                                ...item,
                                variant: event.target.value,
                                sizeKind: event.target.value ? product.sizeKind ?? undefined : undefined,
                              }
                            : item,
                        ),
                      )
                    }
                    className={freightInput}
                  >
                    {line.sourceVariant === "" || !product.variants.includes(line.variant ?? "") ? (
                      <option value="">{product.sizeKind === "tamano" ? "Sin tamaño anotado" : "Sin talla anotada"}</option>
                    ) : null}
                    {product.variants.map((name) => (
                      <option key={name} value={name}>
                        {sizeChoiceLabel(product.sizeKind ?? undefined, name)}
                      </option>
                    ))}
                  </select>
                </label>
              ) : null}
              <div className="flex items-end gap-2">
                <label className="w-28 shrink-0 text-sm font-semibold" htmlFor={`cantidad-${order.id}-${index}`}>
                  Cantidad
                  <input
                    id={`cantidad-${order.id}-${index}`}
                    title="Escribirla no guarda sola. No es dinero cobrado."
                    inputMode="numeric"
                    value={line.quantity}
                    readOnly={!canManageOrderMoney}
                    onChange={(event) =>
                      setLines((current) => current.map((item, position) => (position === index ? { ...item, quantity: event.target.value } : item)))
                    }
                    className={moneyInput(canManageOrderMoney)}
                  />
                </label>
                {canManageOrderMoney && lines.length > 1 ? (
                  <nav aria-label="Línea" className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Línea</span>
                    <button
                      type="button"
                      title="Quitarla de esta lista no guarda sola. No es dinero cobrado."
                      className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold"
                      onClick={() => setLines((current) => current.filter((_, position) => position !== index))}
                    >
                      Quitar
                    </button>
                  </nav>
                ) : null}
              </div>
            </li>
          );
        })}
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
