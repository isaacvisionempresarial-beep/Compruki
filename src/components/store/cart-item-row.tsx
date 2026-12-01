"use client";

import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { type SizeKind } from "@/lib/catalog";
import { CatalogPhoto } from "@/components/store/product-thumb";
import { CartQuantityControl } from "@/components/store/cart-quantity-control";
import { sizeChoiceLabel } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import { CartItemRowInfo, cartItemPayable } from "@/components/store/cart-item-row-info";

export function CartItemRow({
  line,
  product,
  index,
  onRemove,
  onSetVariant,
  onSetQuantity,
}: {
  line: CartLine;
  product: PublicProduct | null;
  index: number;
  onRemove: (sku: string, variant: string) => void;
  onSetVariant: (sku: string, fromVariant: string, toVariant: string, sizeKind?: SizeKind) => void;
  onSetQuantity: (sku: string, variant: string, amount: number) => void;
}) {
  const { payableLine, unit, lineTotal } = cartItemPayable(product, line);
  const primaryImage = product?.images[0];

  return (
    <li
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
          <CartItemRowInfo
            line={line}
            product={product}
            payableLine={payableLine}
            unit={unit}
            onRemove={onRemove}
            onSetVariant={onSetVariant}
          />

          <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-line/80 pt-2.5">
            {payableLine && product ? (
              <CartQuantityControl
                title={product.title}
                variantLabel={
                  line.variant ? sizeChoiceLabel(line.sizeKind ?? product.sizeKind ?? undefined, line.variant) : ""
                }
                quantity={line.quantity}
                onQuantity={(amount) => onSetQuantity(line.sku, line.variant, amount)}
              />
            ) : (
              <p className="text-sm text-muted">Cantidad —</p>
            )}
            <p className="text-right">
              <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">A pagar por este</span>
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
}