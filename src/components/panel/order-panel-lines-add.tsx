"use client";

import { useActionState, useState } from "react";
import { formatCop } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";
import type { OrderableProduct } from "@/server/catalog-store";
import { addOrderLineAction } from "@/server/store-actions";
import { FormTools, freightInput, initialState } from "@/components/panel/order-panel-shared";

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
