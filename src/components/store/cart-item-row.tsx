"use client";

import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { type SizeKind } from "@/lib/catalog";
import { CatalogPhoto } from "@/components/store/product-thumb";
import { CartItemRowFooter } from "@/components/store/cart-item-row-footer";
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
          <CartItemRowFooter
            line={line}
            product={product}
            payableLine={payableLine}
            unit={unit}
            lineTotal={lineTotal}
            onSetQuantity={onSetQuantity}
          />
        </div>
      </div>
    </li>
  );
}
