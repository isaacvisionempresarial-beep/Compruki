"use client";
import { useEffect, type RefObject } from "react";

export function useProductPhotoLightboxDialog(dialogRef: RefObject<HTMLDialogElement | null>, lightboxOpen: boolean) {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxOpen) { if (typeof dialog.showModal === "function") dialog.showModal(); }
    else if (dialog.open) dialog.close();
  }, [lightboxOpen, dialogRef]); }
