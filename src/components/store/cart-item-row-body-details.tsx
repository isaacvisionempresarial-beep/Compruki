"use client";

import type { ComponentProps } from "react";
import { CartItemRowFooter } from "@/components/store/cart-item-row-footer";
import { CartItemRowInfo } from "@/components/store/cart-item-row-info";

type Props = ComponentProps<typeof CartItemRowInfo> & ComponentProps<typeof CartItemRowFooter>;

export function CartItemRowBodyDetails(props: Props) {
  return (
    <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-3">
      <CartItemRowInfo {...props} />
      <CartItemRowFooter {...props} />
    </div>
  );
}
