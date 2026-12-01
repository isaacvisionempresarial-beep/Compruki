"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { PublicProduct } from "@/server/catalog-store";
import { useCart } from "@/components/store/cart-state";
import { rememberCampaignSku } from "@/lib/campaign";
import { productScreenDerived } from "@/components/store/use-product-screen-derived";
import { useProductScreenActions } from "@/components/store/use-product-screen-actions";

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

  useEffect(() => {
    if (fromCampaign) rememberCampaignSku(product.sku);
  }, [fromCampaign, product.sku]);

  const already = cart.ready
    ? (cart.lines.find((line) => line.sku === product.sku && line.variant === variant)?.quantity ?? 0)
    : 0;
  const derived = productScreenDerived(product, variant, already, quantity);

  useEffect(() => {
    const root = document.documentElement;
    if (derived.pieces.length > 0) root.dataset.fichaBeneficios = "1";
    else delete root.dataset.fichaBeneficios;
    return () => {
      delete root.dataset.fichaBeneficios;
    };
  }, [derived.pieces.length]);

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

  return {
    quantity,
    setQuantity,
    variant,
    variantError,
    added,
    lightboxOpen,
    setLightboxOpen,
    photo,
    setPhoto,
    slides: derived.slides,
    dialogRef,
    descriptionParagraphs: derived.descriptionParagraphs,
    descriptionIsLong: derived.descriptionIsLong,
    pieces: derived.pieces,
    sizeLabelCap: derived.sizeLabelCap,
    needsSizeChoice: derived.needsSizeChoice,
    canBuy: derived.canBuy,
    nextQuantity: derived.nextQuantity,
    capped: derived.capped,
    already,
    addToCart: actions.addToCart,
    goCheckout: actions.goCheckout,
    selectVariant: (name: string) => actions.selectVariant(name, setVariant),
  };
}
