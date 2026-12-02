"use client";
import type { PublicProduct } from "@/server/catalog-store";
import { useProductScreenActions } from "@/components/store/use-product-screen-actions";
import { useProductScreenCore } from "@/components/store/use-product-screen-core";
import { packProductScreenReturn } from "@/components/store/use-product-screen-return";
export function useProductScreen(product: PublicProduct, fromCampaign: boolean) {
  const { state, cart, router, already, derived } = useProductScreenCore(product, fromCampaign);
  const actions = useProductScreenActions({ product, quantity: state.quantity, variant: state.variant, needsSizeChoice: derived.needsSizeChoice, cart, router, setVariantError: state.setVariantError, setAdded: state.setAdded });
  return packProductScreenReturn({ ...state, derived, already, actions }); }
