"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useRouter } from "next/navigation";
import type { PublicProduct } from "@/server/catalog-store";
import { useCart } from "@/components/store/cart-state";
import { rememberCampaignSku } from "@/lib/campaign";
import { type PhotoSlide } from "@/components/photo-carousel";
import { highlightPieces } from "@/components/store/product-screen-shared";

export function useProductScreen(product: PublicProduct, fromCampaign: boolean) {
  const [quantity, setQuantity] = useState(1);
  const [variant, setVariant] = useState("");
  const [variantError, setVariantError] = useState(false);
  const [added, setAdded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [photo, setPhoto] = useState(0);
  const slides: PhotoSlide[] = product.images.map((image, index) => ({
    key: image.id,
    src: `/tienda/imagen/${product.sku}?m=${image.id}`,
    alt: index === 0 ? product.title : "",
  }));
  const cart = useCart();
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (fromCampaign) rememberCampaignSku(product.sku);
  }, [fromCampaign, product.sku]);

  const descriptionParagraphs = product.description
    .split(/\r?\n\s*\r?\n/)
    .map((part) => part.trim())
    .filter(Boolean);
  const descriptionIsLong = descriptionParagraphs.length > 1 || product.description.trim().length > 220;
  const pieces = highlightPieces(product.highlights);
  useEffect(() => {
    const root = document.documentElement;
    if (pieces.length > 0) root.dataset.fichaBeneficios = "1";
    else delete root.dataset.fichaBeneficios;
    return () => {
      delete root.dataset.fichaBeneficios;
    };
  }, [pieces.length]);
  const sizeLabelCap = product.sizeKind === "tamano" ? "Tamaño" : "Talla";
  const needsSizeChoice = product.variants.length > 0 && Boolean(product.sizeKind) && !product.variants.includes(variant);
  const canBuy = !needsSizeChoice;
  const already = cart.ready
    ? (cart.lines.find((line) => line.sku === product.sku && line.variant === variant)?.quantity ?? 0)
    : 0;
  const nextQuantity = Math.min(5, already + quantity);
  const capped = already + quantity > 5;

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

  function selectVariant(name: string) {
    setVariant(name);
    setVariantError(false);
  }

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
    slides,
    dialogRef,
    descriptionParagraphs,
    descriptionIsLong,
    pieces,
    sizeLabelCap,
    needsSizeChoice,
    canBuy,
    nextQuantity,
    capped,
    already,
    addToCart,
    goCheckout,
    selectVariant,
  };
}