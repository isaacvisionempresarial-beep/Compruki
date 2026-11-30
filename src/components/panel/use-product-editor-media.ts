"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { MAX_PRODUCT_IMAGES, type CatalogProduct } from "@/lib/catalog";
import { prepareProductImage } from "@/lib/prepare-image";

export function savedMediaNote(kind: "fotos" | "video", reduced: boolean) {
  if (kind === "fotos" && reduced) return "Fotos listas (alguna se redujo). Guarda para aplicar.";
  return kind === "fotos" ? "Fotos listas. Guarda para aplicar." : "Video listo. Guarda para aplicar.";
}

export function useProductEditorMedia(product: CatalogProduct | null) {
  const imagesRef = useRef<HTMLInputElement>(null);
  const imagePickerRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLInputElement>(null);
  const videoPickerRef = useRef<HTMLInputElement>(null);
  const previewsRef = useRef<string[]>([]);
  const [pendingPreviews, setPendingPreviews] = useState<string[]>([]);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [imageNote, setImageNote] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [removed, setRemoved] = useState<string[]>([]);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [clearVideo, setClearVideo] = useState(false);
  const videoUrlRef = useRef<string | null>(null);

  useEffect(() => {
    const previews = previewsRef;
    const videoUrl = videoUrlRef;
    return () => {
      for (const url of previews.current) URL.revokeObjectURL(url);
      if (videoUrl.current) URL.revokeObjectURL(videoUrl.current);
    };
  }, []);

  const savedImages = product?.assets.filter((asset) => asset.kind === "image") ?? [];
  const savedVideo = product?.assets.some((asset) => asset.kind === "video") ?? false;

  async function onPickImages(event: ChangeEvent<HTMLInputElement>) {
    const picked = [...(event.target.files ?? [])];
    event.target.value = "";
    if (picked.length === 0) return;
    const kept = savedImages.filter((asset) => !removed.includes(asset.id)).length;
    const queued = imagesRef.current?.files?.length ?? 0;
    if (kept + queued + picked.length > MAX_PRODUCT_IMAGES) {
      setImageError(`Puedes guardar hasta ${MAX_PRODUCT_IMAGES} fotos.`);
      return;
    }
    const prepared: File[] = [];
    let reduced = false;
    for (const file of picked) {
      const result = await prepareProductImage(file);
      if ("error" in result) {
        setImageError(result.error);
        return;
      }
      prepared.push(result.file);
      reduced = reduced || result.reduced;
    }
    const transfer = new DataTransfer();
    if (imagesRef.current?.files) {
      for (const file of imagesRef.current.files) transfer.items.add(file);
    }
    for (const file of prepared) transfer.items.add(file);
    if (imagesRef.current) imagesRef.current.files = transfer.files;
    const urls = prepared.map((file) => URL.createObjectURL(file));
    previewsRef.current.push(...urls);
    setPhotoIndex(savedImages.length + pendingPreviews.length);
    setPendingPreviews((current) => [...current, ...urls]);
    setImageError(null);
    setImageNote(savedMediaNote("fotos", reduced));
  }

  function onPickVideo(event: ChangeEvent<HTMLInputElement>) {
    const picked = event.target.files?.[0];
    event.target.value = "";
    if (!picked) return;
    if (picked.size > 8_000_000) {
      setImageError("El video puede pesar hasta 8 MB.");
      return;
    }
    if (picked.type && picked.type !== "video/mp4") {
      setImageError("El video tiene que ser MP4.");
      return;
    }
    const transfer = new DataTransfer();
    transfer.items.add(picked);
    if (videoRef.current) videoRef.current.files = transfer.files;
    if (videoUrlRef.current) URL.revokeObjectURL(videoUrlRef.current);
    const url = URL.createObjectURL(picked);
    videoUrlRef.current = url;
    setVideoPreview(url);
    setClearVideo(false);
    setImageError(null);
    setImageNote(savedMediaNote("video", false));
  }

  const photoCount = savedImages.length + pendingPreviews.length;
  const shownPhoto = photoCount === 0 ? 0 : ((photoIndex % photoCount) + photoCount) % photoCount;

  return {
    imagesRef,
    imagePickerRef,
    videoRef,
    videoPickerRef,
    pendingPreviews,
    videoPreview,
    imageNote,
    imageError,
    removed,
    photoIndex,
    clearVideo,
    setPhotoIndex,
    setRemoved,
    setClearVideo,
    onPickImages,
    onPickVideo,
    savedImages,
    savedVideo,
    shownPhoto,
  };
}

export type ProductEditorMediaBindings = ReturnType<typeof useProductEditorMedia>;