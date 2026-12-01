"use client";

import { useRef, useState } from "react";

export function useProductScreenState() {
  const [quantity, setQuantity] = useState(1);
  const [variant, setVariant] = useState("");
  const [variantError, setVariantError] = useState(false);
  const [added, setAdded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [photo, setPhoto] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  return {
    quantity,
    setQuantity,
    variant,
    setVariant,
    variantError,
    setVariantError,
    added,
    setAdded,
    lightboxOpen,
    setLightboxOpen,
    photo,
    setPhoto,
    dialogRef,
  };
}
