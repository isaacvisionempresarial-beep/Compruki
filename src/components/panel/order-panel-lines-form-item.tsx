"use client";

import { formatCop } from "@/lib/format";
import { lineName } from "@/lib/store-order";
import { LinesFormItemQuantity } from "@/components/panel/order-panel-lines-form-item-quantity";
import type { LinesFormItemProps } from "@/components/panel/order-panel-lines-form-item-props";
import { LinesFormItemVariant } from "@/components/panel/order-panel-lines-form-item-variant";

export type { DraftLine } from "@/components/panel/order-panel-lines-form-item-types";
export { linesFormSizeHold } from "@/components/panel/order-panel-lines-form-item-helpers";

function opsMeta(product: NonNullable<LinesFormItemProps["products"][number]> | undefined) {
  if (!product) return "";
  return [
    product.warehouseCity ? `Bodega ${product.warehouseCity}` : "",
    `Stock ${product.stock}`,
    product.supplierContact ? `Contacto ${product.supplierContact}` : "",
    product.dropiShipGroupLabel ? `Envío ${product.dropiShipGroupLabel}` : "",
  ]
    .filter(Boolean)
    .join(" · ");
}

export function LinesFormItem({
  line,
  index,
  orderId,
  products,
  lines,
  setLines,
  canManageOrderMoney,
  choiceEpoch,
}: LinesFormItemProps) {
  const product = products.find((item) => item.sku === line.sku);
  const sized = Boolean(product?.sizeKind && product.variants.length > 0);
  const ops = opsMeta(product);
  return (
    <li className="grid gap-2">
      <p className="text-sm">
        {lineName(line)}
        <span className="mt-1 block text-muted">
          Precio guardado {formatCop(line.unitPrice)} cada uno. No es dinero cobrado.
        </span>
        {ops ? <span className="mt-1 block text-xs text-muted">{ops}</span> : null}
      </p>
      {sized && product?.sizeKind ? (
        <LinesFormItemVariant
          line={line}
          index={index}
          orderId={orderId}
          product={product}
          choiceEpoch={choiceEpoch}
          setLines={setLines}
        />
      ) : null}
      <LinesFormItemQuantity
        line={line}
        index={index}
        orderId={orderId}
        lines={lines}
        setLines={setLines}
        canManageOrderMoney={canManageOrderMoney}
      />
    </li>
  );
}
