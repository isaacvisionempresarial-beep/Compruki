"use client";

import { flushSync } from "react-dom";
import type { PublicProduct } from "@/server/catalog-store";
import type { useCart } from "@/components/store/cart-state";

type CartApi = ReturnType<typeof useCart>;

export function runProductCartNav({
  needsSizeChoice,
  setVariantError,
  cart,
  product,
  quantity,
  variant,
  setAdded,
  router,
  href,
}: {
  needsSizeChoice: boolean;
  setVariantError: (value: boolean) => void;
  cart: CartApi;
  product: PublicProduct;
  quantity: number;
  variant: string;
  setAdded: (value: boolean) => void;
  router: { push: (href: string) => void };
  href: string;
}) {
  if (needsSizeChoice) {
    setVariantError(true);
    return;
  }
  flushSync(() => {
    cart.add(product.sku, quantity, variant, product.sizeKind ?? undefined);
    setAdded(true);
  });
  router.push(href);
}
