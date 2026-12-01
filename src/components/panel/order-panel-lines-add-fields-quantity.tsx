"use client";

import { formatCop } from "@/lib/format";
import { freightInput } from "@/components/panel/order-panel-shared";

export function AddProductQuantityField({
  orderId,
  quantity,
  setQuantity,
  quantityReady,
  alreadyOnOrder,
  preview,
}: {
  orderId: string;
  quantity: string;
  setQuantity: (value: string) => void;
  quantityReady: boolean;
  alreadyOnOrder: boolean;
  preview: number | null;
}) {
  return (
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
  );
}
