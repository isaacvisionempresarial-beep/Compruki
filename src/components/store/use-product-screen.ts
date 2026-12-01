"use client";

import { useRef, useState } from "react";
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

export function useProductScreen(product: PublicProduct, fromCampaign: boolean) {
  const [quantity, setQuantity] = useState(1);
  const [variant, setVariant] = useState("");
  const [variantError, setVariantError] = useState(false);
  const [added, setAdded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [photo, setPhoto] = useState(0);
  const cart = useCart();
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useProductScreenCampaign(fromCampaign, product.sku);

  const already = cart.ready
    ? (cart.lines.find((line) => line.sku === product.sku && line.variant === variant)?.quantity ?? 0)
    : 0;
  const derived = productScreenDerived(product, variant, already, quantity);
  useProductScreenBeneficiosFlag(derived.pieces.length);

  const actions = useProductScreenActions({
    product,
    quantity,
    variant,
    needsSizeChoice: derived.needsSizeChoice,
    cart,
    router,
    setVariantError,
    setAdded,
  });

  return packProductScreenReturn({
    quantity,
    setQuantity,
    variant,
    variantError,
    added,
    lightboxOpen,
    setLightboxOpen,
    photo,
    setPhoto,
    derived,
    dialogRef,
    already,
    actions,
    setVariant,
  });
}
