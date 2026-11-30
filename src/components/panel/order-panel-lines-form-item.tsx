"use client";

import type { Dispatch, SetStateAction } from "react";
import { sizeChoiceLabel, variantFits, type SizeKind } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import { lineName } from "@/lib/store-order";
import type { OrderableProduct } from "@/server/catalog-store";
import { freightInput, moneyInput } from "@/components/panel/order-panel-shared";

type DraftLine = {
  sku: string;
  title: string;
  unitPrice: number;
  quantity: string;
  variant?: string;
  sourceVariant: string;
  sizeKind?: SizeKind;
  unitCost?: number;
  unitShipping?: number;
  unitCommissions?: number;
};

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
        <label className="text-sm font-semibold" htmlFor={`talla-${orderId}-${index}`}>
          {product.sizeKind === "tamano" ? "Tamaño" : "Talla"}
          <select
            id={`talla-${orderId}-${index}`}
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
        <label className="w-28 shrink-0 text-sm font-semibold" htmlFor={`cantidad-${orderId}-${index}`}>
          Cantidad
          <input
            id={`cantidad-${orderId}-${index}`}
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
}

export function linesFormSizeHold(lines: DraftLine[], products: OrderableProduct[]) {
  return lines.some((line) => {
    const product = products.find((item) => item.sku === line.sku);
    return Boolean(product?.sizeKind && product.variants.length > 0 && !variantFits(product.variants, line.variant ?? ""));
  });
}