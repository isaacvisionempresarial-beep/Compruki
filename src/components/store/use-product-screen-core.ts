"use client";
import { useRouter } from "next/navigation";
import type { PublicProduct } from "@/server/catalog-store";
import { useCart } from "@/components/store/cart-state";
import { productScreenDerived } from "@/components/store/use-product-screen-derived";
import { useProductScreenBeneficiosFlag, useProductScreenCampaign } from "@/components/store/use-product-screen-effects";
import { useProductScreenState } from "@/components/store/use-product-screen-state";
export function useProductScreenCore(product: PublicProduct, fromCampaign: boolean) {
  const state = useProductScreenState(), cart = useCart(), router = useRouter();
  useProductScreenCampaign(fromCampaign, product.sku); const already = cart.ready ? (cart.lines.find((line) => line.sku === product.sku && line.variant === state.variant)?.quantity ?? 0) : 0; const derived = productScreenDerived(product, state.variant, already, state.quantity);
  useProductScreenBeneficiosFlag(derived.pieces.length);
  return { state, cart, router, already, derived };
}
