"use client";

import type { CatalogProduct } from "@/lib/catalog";
import type { ProductEditorMediaBindings } from "@/components/panel/use-product-editor-media";
import { ProductEditorMediaUpload } from "@/components/panel/product-editor-media-upload";
import { ProductEditorMediaGallery } from "@/components/panel/product-editor-media-gallery";
import { ProductEditorMediaVideo } from "@/components/panel/product-editor-media-video";

export function ProductEditorMediaSection({
  product,
  media,
}: {
  product: CatalogProduct | null;
  media: ProductEditorMediaBindings;
}) {
  const {
    imagesRef,
    imagePickerRef,
    videoRef,
    videoPickerRef,
    pendingPreviews,
    videoPreview,
    imageNote,
    imageError,
    removed,
    clearVideo,
    setPhotoIndex,
    setRemoved,
    setClearVideo,
    onPickImages,
    onPickVideo,
    savedImages,
    savedVideo,
    shownPhoto,
  } = media;

  return (
    <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2.5">
      <ProductEditorMediaUpload
        imagePickerRef={imagePickerRef}
        imagesRef={imagesRef}
        videoPickerRef={videoPickerRef}
        videoRef={videoRef}
        savedVideo={Boolean(savedVideo)}
        videoPreview={videoPreview}
        onPickImages={onPickImages}
        onPickVideo={onPickVideo}
      />

      <ProductEditorMediaGallery
        product={product}
        savedImages={savedImages}
        pendingPreviews={pendingPreviews}
        shownPhoto={shownPhoto}
        setPhotoIndex={setPhotoIndex}
        removed={removed}
        setRemoved={setRemoved}
      />

      <ProductEditorMediaVideo
        productSku={product?.sku}
        videoPreview={videoPreview}
        savedVideo={Boolean(savedVideo)}
        clearVideo={clearVideo}
        setClearVideo={setClearVideo}
      />

      {imageNote ? <p className="mt-1.5 text-[11px] text-ink">{imageNote}</p> : null}
      {imageError ? (
        <p role="alert" className="mt-1.5 text-[11px] font-medium text-danger">
          {imageError}
        </p>
      ) : null}
    </div>
  );
}