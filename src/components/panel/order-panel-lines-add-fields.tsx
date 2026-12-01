"use client";

import { formatCop } from "@/lib/format";
import type { OrderableProduct } from "@/server/catalog-store";
import { freightInput } from "@/components/panel/order-panel-shared";

export function AddProductFormFields({
  orderId,
  products,
  sku,
  setSku,
  variant,
  setVariant,
  quantity,
  setQuantity,
  chosen,
  quantityReady,
  alreadyOnOrder,
  preview,
}: {
  orderId: string;
  products: OrderableProduct[];
  sku: string;
  setSku: (value: string) => void;
  variant: string;
  setVariant: (value: string) => void;
  quantity: string;
  setQuantity: (value: string) => void;
  chosen: OrderableProduct | undefined;
  quantityReady: boolean;
  alreadyOnOrder: boolean;
  preview: number | null;
}) {
  return (
    <>
      <label className="text-sm font-semibold" htmlFor={`agregar-${orderId}`}>
        Agregar producto
        <select
          id={`agregar-${orderId}`}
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
        <label className="text-sm font-semibold" htmlFor={`variante-${orderId}`}>
          {chosen.sizeKind === "tamano" ? "Tamaño" : "Talla"}
          <select
            id={`variante-${orderId}`}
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
      <label className="text-sm font-semibold" htmlFor={`agregar-cantidad-${orderId}`}>
        Cantidad
        <input
          id={`agregar-cantidad-${orderId}`}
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
    </>
  );
}