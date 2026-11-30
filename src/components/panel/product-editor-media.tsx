"use client";

import { MAX_PRODUCT_IMAGES, type CatalogProduct } from "@/lib/catalog";
import { PhotoCarousel } from "@/components/photo-carousel";
import type { ProductEditorMediaBindings } from "@/components/panel/use-product-editor-media";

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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
          Fotos · hasta {MAX_PRODUCT_IMAGES} · video MP4
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="inline-flex h-8 items-center rounded-[8px] border border-line bg-canvas px-2.5 text-[12px] font-semibold hover:bg-subtle"
            onClick={() => imagePickerRef.current?.click()}
          >
            Agregar fotos
          </button>
          <button
            type="button"
            className="inline-flex h-8 items-center rounded-[8px] border border-line bg-canvas px-2.5 text-[12px] font-semibold hover:bg-subtle"
            onClick={() => videoPickerRef.current?.click()}
          >
            {savedVideo || videoPreview ? "Cambiar video" : "Agregar video"}
          </button>
        </div>
      </div>
      <input
        ref={imagePickerRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
        multiple
        className="sr-only"
        onChange={onPickImages}
      />
      <input ref={imagesRef} name="images" type="file" multiple className="hidden" tabIndex={-1} aria-hidden="true" />
      <input ref={videoPickerRef} type="file" accept="video/mp4,.mp4" className="sr-only" onChange={onPickVideo} />
      <input ref={videoRef} name="video" type="file" accept="video/mp4,.mp4" className="hidden" tabIndex={-1} aria-hidden="true" />

      {savedImages.length === 0 && pendingPreviews.length === 0 ? (
        <p className="mt-2 text-[11px] text-muted">Sin fotos todavía.</p>
      ) : (
        <div className="mt-2">
          <PhotoCarousel
            slides={[
              ...savedImages.map((asset) => ({
                key: asset.id,
                src: `/panel/imagen/${product?.sku}?m=${asset.id}`,
                alt: "",
              })),
              ...pendingPreviews.map((url) => ({
                key: url,
                src: url,
                alt: "Vista previa de una foto nueva",
              })),
            ]}
            label="Fotos del producto"
            photoTitle="Foto del producto"
            moveTitle="Pasar foto"
            brokenNote="No se pudo cargar"
            frameClassName="h-[min(16rem,40vh)] w-full max-w-md"
            singleClassName="max-h-[16rem] w-full object-contain"
            roundedClassName="rounded-[10px]"
            index={shownPhoto}
            onIndexChange={setPhotoIndex}
          />
          {savedImages.map((asset) => (
            <label
              key={asset.id}
              className={savedImages[shownPhoto]?.id === asset.id ? "mt-1.5 flex items-center gap-2 text-[11px]" : "hidden"}
            >
              <input
                type="checkbox"
                name="removeAsset"
                value={asset.id}
                checked={removed.includes(asset.id)}
                className="h-3.5 w-3.5"
                onChange={(event) =>
                  setRemoved((current) =>
                    event.target.checked ? [...current, asset.id] : current.filter((id) => id !== asset.id),
                  )
                }
              />
              Quitar esta foto al guardar
            </label>
          ))}
        </div>
      )}

      {videoPreview || (savedVideo && !clearVideo) ? (
        <video
          src={videoPreview ?? `/panel/video/${product?.sku}`}
          controls
          className="mt-2 max-h-48 w-full max-w-md rounded-[10px] bg-canvas"
        />
      ) : null}
      {savedVideo ? (
        <label className="mt-1.5 flex items-center gap-2 text-[11px]">
          <input
            type="checkbox"
            name="clearVideo"
            checked={clearVideo}
            className="h-3.5 w-3.5"
            onChange={(event) => setClearVideo(event.target.checked)}
          />
          Quitar video al guardar
        </label>
      ) : null}
      {imageNote ? <p className="mt-1.5 text-[11px] text-ink">{imageNote}</p> : null}
      {imageError ? (
        <p role="alert" className="mt-1.5 text-[11px] font-medium text-danger">
          {imageError}
        </p>
      ) : null}
    </div>
  );
}