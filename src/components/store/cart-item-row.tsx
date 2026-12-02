"use client";
import { CartItemRowBody } from "@/components/store/cart-item-row-body";
import type { CartItemRowBodyProps } from "@/components/store/cart-item-row-body-types";
export function CartItemRow({ line, product, index, onRemove, onSetVariant, onSetQuantity }: CartItemRowBodyProps & { index: number }) {
  return (
    <li className="store-rise elevate-1 overflow-hidden rounded-[18px] border border-line bg-card" style={{ animationDelay: `${Math.min(index, 6) * 45}ms` }}>
      <CartItemRowBody line={line} product={product} onRemove={onRemove} onSetVariant={onSetVariant} onSetQuantity={onSetQuantity} />
    </li>
  );
}
