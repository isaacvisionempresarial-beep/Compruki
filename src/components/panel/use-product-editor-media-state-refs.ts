"use client";

import { useEffect, useRef, useState } from "react";

export function useProductEditorMediaStateRefs() {
  const imagesRef = useRef<HTMLInputElement>(null);
  const imagePickerRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLInputElement>(null);
  const videoPickerRef = useRef<HTMLInputElement>(null);
  const previewsRef = useRef<string[]>([]);
  const videoUrlRef = useRef<string | null>(null);
  const [pendingPreviews, setPendingPreviews] = useState<string[]>([]);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [imageNote, setImageNote] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [removed, setRemoved] = useState<string[]>([]);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [clearVideo, setClearVideo] = useState(false);

  useEffect(() => {
    const previews = previewsRef;
    const videoUrl = videoUrlRef;
    return () => {
      for (const url of previews.current) URL.revokeObjectURL(url);
      if (videoUrl.current) URL.revokeObjectURL(videoUrl.current);
    };
  }, []);

  return {
    imagesRef,
    imagePickerRef,
    videoRef,
    videoPickerRef,
    previewsRef,
    videoUrlRef,
    pendingPreviews,
    setPendingPreviews,
    videoPreview,
    setVideoPreview,
    imageNote,
    setImageNote,
    imageError,
    setImageError,
    removed,
    setRemoved,
    photoIndex,
    setPhotoIndex,
    clearVideo,
    setClearVideo,
  };
}
