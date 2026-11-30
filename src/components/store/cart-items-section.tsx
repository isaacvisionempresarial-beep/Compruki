"use client";

import Link from "next/link";
import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { sizeChoiceLabel, variantFits, type SizeKind } from "@/lib/catalog";
import { CatalogPhoto } from "@/components/store/product-thumb";
import { CartQuantityControl } from "@/components/store/cart-quantity-control";
import { formatCop } from "@/lib/format";

export type CartRow = {
  line: CartLine;
  product: PublicProduct | null;
};

export function CartItemsSection({
  rows,
  onRemove,
  onSetVariant,
  onSetQuantity,
}: {
  rows: CartRow[];
  onRemove: (sku: string, variant: string) => void;
  onSetVariant: (sku: string, fromVariant: string, toVariant: string, sizeKind?: SizeKind) => void;
  onSetQuantity: (sku: string, variant: string, amount: number) => void;
}) {
  if (rows.length === 0) {
    return (
      <div className="elevate-1 rounded-[18px] border border-dashed border-line bg-card/80 px-4 py-10 text-center">
        <p className="store-display text-base font-bold tracking-tight">Carrito vacío</p>
        <p className="mt-1 text-sm leading-5 text-muted">Agrega algo desde la tienda. Vacío no registra pedido ni cobra.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-2.5">
      {rows.map(({ line, product }, index) => {
        const payableLine = Boolean(product?.available && variantFits(product.variants, line.variant));
        const unit = payableLine && product ? product.price : null;
        const lineTotal = unit === null ? null : unit * line.quantity;
        const primaryImage = product?.images[0];
        return (
          <li
            key={`${line.sku}:${line.variant}`}
            className="store-rise elevate-1 overflow-hidden rounded-[18px] border border-line bg-card"
            style={{ animationDelay: `${Math.min(index, 6) * 45}ms` }}
          >
            <div className="flex flex-col sm:flex-row">
              <CatalogPhoto
                sku={line.sku}
                alt={product?.title ?? ""}
                query={primaryImage ? `m=${primaryImage.id}` : undefined}
                note="Sin foto en el catálogo."
                frameClassName="h-36 w-full shrink-0 bg-subtle sm:h-auto sm:w-36 lg:w-40"
                imgClassName="h-full w-full object-cover sm:min-h-[9.5rem]"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-3">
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
                      {line.variant
                        ? ` · ${sizeChoiceLabel(line.sizeKind ?? product?.sizeKind ?? undefined, line.variant)}`
                        : ""}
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

                <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-line/80 pt-2.5">
                  {payableLine && product ? (
                    <CartQuantityControl
                      title={product.title}
                      variantLabel={
                        line.variant
                          ? sizeChoiceLabel(line.sizeKind ?? product.sizeKind ?? undefined, line.variant)
                          : ""
                      }
                      quantity={line.quantity}
                      onQuantity={(amount) => onSetQuantity(line.sku, line.variant, amount)}
                    />
                  ) : (
                    <p className="text-sm text-muted">Cantidad —</p>
                  )}
                  <p className="text-right">
                    <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
                      A pagar por este
                    </span>
                    <span className="store-display text-lg font-extrabold tabular-nums">
                      {lineTotal === null ? "—" : formatCop(lineTotal)}
                    </span>
                    {unit !== null && line.quantity > 1 ? (
                      <span className="mt-0.5 block text-[11px] text-muted">
                        {line.quantity} × {formatCop(unit)}
                      </span>
                    ) : null}
                  </p>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}