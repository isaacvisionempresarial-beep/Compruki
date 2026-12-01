"use client";

import { flushSync } from "react-dom";
import type { PublicProduct } from "@/server/catalog-store";
import type { useCart } from "@/components/store/cart-state";

type CartApi = ReturnType<typeof useCart>;

export function useProductScreenActions({
  product,
  quantity,
  variant,
  needsSizeChoice,
  cart,
  router,
  setVariantError,
  setAdded,
}: {
  product: PublicProduct;
  quantity: number;
  variant: string;
  needsSizeChoice: boolean;
  cart: CartApi;
  router: { push: (href: string) => void };
  setVariantError: (value: boolean) => void;
  setAdded: (value: boolean) => void;
}) {
  function addToCart() {
    if (needsSizeChoice) {
      setVariantError(true);
      return;
    }
    flushSync(() => {
      cart.add(product.sku, quantity, variant, product.sizeKind ?? undefined);
      setAdded(true);
    });
    router.push("/tienda/carrito");
  }

  function goCheckout() {
    if (needsSizeChoice) {
      setVariantError(true);
      return;
    }
    flushSync(() => {
      cart.add(product.sku, quantity, variant, product.sizeKind ?? undefined);
      setAdded(true);
    });
    router.push("/tienda/pagar");
  }

  function selectVariant(name: string, setVariant: (value: string) => void) {
    setVariant(name);
    setVariantError(false);
  }

  return { addToCart, goCheckout, selectVariant };
}
