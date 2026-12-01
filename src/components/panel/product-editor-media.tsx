"use client";

import type { CatalogProduct } from "@/lib/catalog";
import type { ProductEditorMediaBindings } from "@/components/panel/use-product-editor-media";
import { ProductEditorMediaUpload } from "@/components/panel/product-editor-media-upload";
import { ProductEditorMediaGallery } from "@/components/panel/product-editor-media-gallery";
import { ProductEditorMediaVideo } from "@/components/panel/product-editor-media-video";
import { ProductEditorMediaNotes } from "@/components/panel/product-editor-media-notes";

export function ProductEditorMediaSection({
  product,
  media,
}: {
  product: CatalogProduct | null;
  media: ProductEditorMediaBindings;
}) {
  return (
    <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2.5">
      <ProductEditorMediaUpload
        imagePickerRef={media.imagePickerRef}
        imagesRef={media.imagesRef}
        videoPickerRef={media.videoPickerRef}
        videoRef={media.videoRef}
        savedVideo={Boolean(media.savedVideo)}
        videoPreview={media.videoPreview}
        onPickImages={media.onPickImages}
        onPickVideo={media.onPickVideo}
      />
      <ProductEditorMediaGallery
        product={product}
        savedImages={media.savedImages}
        pendingPreviews={media.pendingPreviews}
        shownPhoto={media.shownPhoto}
        setPhotoIndex={media.setPhotoIndex}
        removed={media.removed}
        setRemoved={media.setRemoved}
      />
      <ProductEditorMediaVideo
        productSku={product?.sku}
        videoPreview={media.videoPreview}
        savedVideo={Boolean(media.savedVideo)}
        clearVideo={media.clearVideo}
        setClearVideo={media.setClearVideo}
      />
      <ProductEditorMediaNotes imageNote={media.imageNote} imageError={media.imageError} />
    </div>
  );
}
