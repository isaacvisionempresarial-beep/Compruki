"use client";

import { CatalogPhoto } from "@/components/store/product-thumb";
import { CartItemRowBodyDetails } from "@/components/store/cart-item-row-body-details";
import type { CartItemRowBodyProps } from "@/components/store/cart-item-row-body-types";
import { cartItemPayable } from "@/components/store/cart-item-row-info";

export function CartItemRowBody({ line, product, onRemove, onSetVariant, onSetQuantity }: CartItemRowBodyProps) {
  const { payableLine, unit, lineTotal } = cartItemPayable(product, line), primaryImage = product?.images[0];

  return (
    <div className="flex flex-col sm:flex-row">
      <CatalogPhoto sku={line.sku} alt={product?.title ?? ""} note="Sin foto en el catálogo." query={primaryImage ? `m=${primaryImage.id}` : undefined} frameClassName="h-36 w-full shrink-0 bg-subtle sm:h-auto sm:w-36 lg:w-40" imgClassName="h-full w-full object-cover sm:min-h-[9.5rem]" />
      <CartItemRowBodyDetails line={line} product={product} payableLine={payableLine} unit={unit} lineTotal={lineTotal} onRemove={onRemove} onSetVariant={onSetVariant} onSetQuantity={onSetQuantity} />
    </div>
  );
}
