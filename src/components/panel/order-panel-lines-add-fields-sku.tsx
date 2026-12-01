"use client";

import { formatCop } from "@/lib/format";
import type { OrderableProduct } from "@/server/catalog-store";
import { freightInput } from "@/components/panel/order-panel-shared";

export function AddProductSkuField({
  orderId,
  products,
  sku,
  setSku,
  setVariant,
}: {
  orderId: string;
  products: OrderableProduct[];
  sku: string;
  setSku: (value: string) => void;
  setVariant: (value: string) => void;
}) {
  return (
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
  );
}
