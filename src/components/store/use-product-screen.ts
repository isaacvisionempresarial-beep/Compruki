"use client";

import { useRouter } from "next/navigation";
import type { PublicProduct } from "@/server/catalog-store";
import { useCart } from "@/components/store/cart-state";
import { productScreenDerived } from "@/components/store/use-product-screen-derived";
import { useProductScreenActions } from "@/components/store/use-product-screen-actions";
import { packProductScreenReturn } from "@/components/store/use-product-screen-return";
import {
  useProductScreenBeneficiosFlag,
  useProductScreenCampaign,
} from "@/components/store/use-product-screen-effects";
import { useProductScreenState } from "@/components/store/use-product-screen-state";

export function useProductScreen(product: PublicProduct, fromCampaign: boolean) {
  const state = useProductScreenState();
  const cart = useCart();
  const router = useRouter();

  useProductScreenCampaign(fromCampaign, product.sku);

  const already = cart.ready
    ? (cart.lines.find((line) => line.sku === product.sku && line.variant === state.variant)?.quantity ?? 0)
    : 0;
  const derived = productScreenDerived(product, state.variant, already, state.quantity);
  useProductScreenBeneficiosFlag(derived.pieces.length);

  const actions = useProductScreenActions({
    product,
    quantity: state.quantity,
    variant: state.variant,
    needsSizeChoice: derived.needsSizeChoice,
    cart,
    router,
    setVariantError: state.setVariantError,
    setAdded: state.setAdded,
  });

  return packProductScreenReturn({ ...state, derived, already, actions });
}
