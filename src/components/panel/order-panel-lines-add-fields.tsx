"use client";

import { formatCop } from "@/lib/format";
import type { OrderableProduct } from "@/server/catalog-store";
import { freightInput } from "@/components/panel/order-panel-shared";
import { AddProductQuantityField } from "@/components/panel/order-panel-lines-add-fields-quantity";
import { AddProductVariantField } from "@/components/panel/order-panel-lines-add-fields-variant";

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
      {chosen ? (
        <AddProductVariantField
          orderId={orderId}
          chosen={chosen}
          variant={variant}
          setVariant={setVariant}
        />
      ) : null}
      <AddProductQuantityField
        orderId={orderId}
        quantity={quantity}
        setQuantity={setQuantity}
        quantityReady={quantityReady}
        alreadyOnOrder={alreadyOnOrder}
        preview={preview}
      />
    </>
  );
}
