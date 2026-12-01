"use client";

import type { Dispatch, SetStateAction } from "react";
import { formatCop } from "@/lib/format";
import { lineName } from "@/lib/store-order";
import type { OrderableProduct } from "@/server/catalog-store";
import { LinesFormItemQuantity } from "@/components/panel/order-panel-lines-form-item-quantity";
import type { DraftLine } from "@/components/panel/order-panel-lines-form-item-types";
import { LinesFormItemVariant } from "@/components/panel/order-panel-lines-form-item-variant";

export type { DraftLine } from "@/components/panel/order-panel-lines-form-item-types";
export { linesFormSizeHold } from "@/components/panel/order-panel-lines-form-item-helpers";

export function LinesFormItem({
  line,
  index,
  orderId,
  products,
  lines,
  setLines,
  canManageOrderMoney,
  choiceEpoch,
}: {
  line: DraftLine;
  index: number;
  orderId: string;
  products: OrderableProduct[];
  lines: DraftLine[];
  setLines: Dispatch<SetStateAction<DraftLine[]>>;
  canManageOrderMoney: boolean;
  choiceEpoch: number;
}) {
  const product = products.find((item) => item.sku === line.sku);
  const sized = Boolean(product?.sizeKind && product.variants.length > 0);

  return (
    <li className="grid gap-2">
      <p className="text-sm">
        {lineName(line)}
        <span className="mt-1 block text-muted">Precio guardado {formatCop(line.unitPrice)} cada uno. No es dinero cobrado.</span>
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