"use client";

import Link from "next/link";
import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { sizeChoiceLabel, variantFits, type SizeKind } from "@/lib/catalog";
import { formatCop } from "@/lib/format";

export function CartItemRowInfo({
  line,
  product,
  payableLine,
  unit,
  onRemove,
  onSetVariant,
}: {
  line: CartLine;
  product: PublicProduct | null;
  payableLine: boolean;
  unit: number | null;
  onRemove: (sku: string, variant: string) => void;
  onSetVariant: (sku: string, fromVariant: string, toVariant: string, sizeKind?: SizeKind) => void;
}) {
  return (
    <>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          {product ? (
            <Link
              href={`/tienda/producto/${product.sku}`}
              title="Abrirla no cambia el precio publicado ni crea un pedido."
              className="text-sm font-bold text-ink underline-offset-2 hover:text-accent-strong hover:underline"
            >
              {product.title}
            </Link>
          ) : (
            <p className="text-sm font-bold">Ya no está en la tienda</p>
          )}
          <p className="mt-0.5 text-[11px] text-muted">
            SKU {line.sku}
            {line.variant ? ` · ${sizeChoiceLabel(line.sizeKind ?? product?.sizeKind ?? undefined, line.variant)}` : ""}
          </p>
          {unit !== null ? (
            <p className="mt-1 text-xs font-semibold tabular-nums text-ink">
              Precio publicado: {formatCop(unit)}
              <span className="font-normal text-muted"> c/u</span>
            </p>
          ) : null}
        </div>
        <button
          type="button"
          title="Quitarla no registra pedido ni cobra."
          className="shrink-0 rounded-[8px] px-2 py-1 text-xs font-semibold text-muted hover:bg-subtle hover:text-danger"
          onClick={() => onRemove(line.sku, line.variant)}
        >
          Quitar
        </button>
      </div>

      {product?.available && product.variants.length > 0 && product.sizeKind ? (
        <label className="block text-xs font-semibold">
          {product.sizeKind === "tamano" ? "Tamaño" : "Talla"}
          <select
            value={product.variants.includes(line.variant) ? line.variant : ""}
            title={
              product.sizeKind === "tamano"
                ? "Elegirlo no cambia el precio ni registra pedido."
                : "Elegirla no cambia el precio ni registra pedido."
            }
            onChange={(event) =>
              onSetVariant(line.sku, line.variant, event.target.value, product.sizeKind ?? undefined)
            }
            className="mt-1 h-8 w-full max-w-[13rem] rounded-[8px] border border-line bg-canvas px-2 text-sm font-semibold"
          >
            {product.variants.includes(line.variant) ? null : (
              <option value="">{product.sizeKind === "tamano" ? "Elige el tamaño" : "Elige la talla"}</option>
            )}
            {product.variants.map((name) => (
              <option key={name} value={name}>
                {sizeChoiceLabel(product.sizeKind ?? undefined, name)}
              </option>
            ))}
          </select>
        </label>
      ) : null}

      {!payableLine ? (
        <p className="text-sm text-coral-strong">
          {product?.available && product.variants.length > 0
            ? product.sizeKind === "tamano"
              ? "Elige el tamaño para continuar."
              : "Elige la talla para continuar."
            : "Ya no se puede pedir. Quítalo para continuar."}
        </p>
      ) : null}
    </>
  );
}

export function cartItemPayable(product: PublicProduct | null, line: CartLine) {
  const payableLine = Boolean(product?.available && variantFits(product.variants, line.variant));
  const unit = payableLine && product ? product.price : null;
  const lineTotal = unit === null ? null : unit * line.quantity;
  return { payableLine, unit, lineTotal };
}