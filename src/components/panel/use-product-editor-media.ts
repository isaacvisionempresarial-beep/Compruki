"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { type CatalogProduct } from "@/lib/catalog";
import {
  pickProductImages,
  pickProductVideo,
  savedMediaNote,
} from "@/components/panel/use-product-editor-media-handlers";

export { savedMediaNote } from "@/components/panel/use-product-editor-media-handlers";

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
  const keptSavedCount = savedImages.filter((asset) => !removed.includes(asset.id)).length;

  async function onPickImages(event: ChangeEvent<HTMLInputElement>) {
    await pickProductImages(event, {
      imagesRef,
      previewsRef,
      savedImageCount: keptSavedCount,
      pendingCount: pendingPreviews.length,
      setPhotoIndex,
      setPendingPreviews,
      setImageError,
      setImageNote,
    });
  }

  function onPickVideo(event: ChangeEvent<HTMLInputElement>) {
    pickProductVideo(event, {
      videoRef,
      videoUrlRef,
      setVideoPreview,
      setClearVideo,
      setImageError,
      setImageNote,
    });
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