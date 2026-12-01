"use client";

import type { PublicProduct } from "@/server/catalog-store";
import type { useCart } from "@/components/store/cart-state";
import { runProductCartNav } from "@/components/store/use-product-screen-actions-cart";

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
  const shared = { needsSizeChoice, setVariantError, cart, product, quantity, variant, setAdded, router };

  function addToCart() {
    runProductCartNav({ ...shared, href: "/tienda/carrito" });
  }

  function goCheckout() {
    runProductCartNav({ ...shared, href: "/tienda/pagar" });
  }

  function selectVariant(name: string, setVariant: (value: string) => void) {
    setVariant(name);
    setVariantError(false);
  }

  return { addToCart, goCheckout, selectVariant };
}
