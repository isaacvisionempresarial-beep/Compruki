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
  const savedVideo = Boolean(media.savedVideo);
  return (
    <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2.5">
      <ProductEditorMediaUpload {...media} savedVideo={savedVideo} />
      <ProductEditorMediaGallery {...media} product={product} />
      <ProductEditorMediaVideo {...media} productSku={product?.sku} savedVideo={savedVideo} />
      <ProductEditorMediaNotes imageNote={media.imageNote} imageError={media.imageError} />
    </div>
  );
}
