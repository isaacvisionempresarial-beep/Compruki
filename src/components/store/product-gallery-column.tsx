"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { PhotoCarousel, type PhotoSlide } from "@/components/photo-carousel";

export function ProductGalleryColumn({
  product,
  slides,
  photo,
  onPhotoChange,
  onOpenLightbox,
}: {
  product: PublicProduct;
  slides: PhotoSlide[];
  photo: number;
  onPhotoChange: (index: number) => void;
  onOpenLightbox: () => void;
}) {
  return (
    <div className="store-rise min-w-0" style={{ animationDelay: "140ms" }}>
      <div className="grid gap-3">
        {slides.length === 0 ? (
          <div className="grid min-h-36 place-items-center rounded-[14px] border border-line bg-subtle px-4 text-center">
            <div>
              <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
              <p className="mt-0.5 text-sm font-semibold text-muted">Sin foto en la ficha</p>
              <p className="mt-1 text-xs text-muted">El precio publicado no cambia. La ficha muestra solo lo revisado en el catálogo.</p>
            </div>
          </div>
        ) : (
          <PhotoCarousel
            slides={slides}
            label={`Fotos de ${product.title}`}
            frameClassName="aspect-[4/5] w-full max-h-[70vh] overflow-hidden rounded-[14px]"
            index={photo}
            onIndexChange={onPhotoChange}
            onOpen={onOpenLightbox}
            priority
            corner={
              <div className="pointer-events-none absolute top-4 left-4 z-10 rounded-[10px] bg-card/90 px-3 py-2 text-[10px] font-extrabold tracking-[0.08em] text-muted uppercase backdrop-blur-sm">
                {product.available ? "Disponible para pedir" : "No se puede pedir ahora"}
              </div>
            }
          />
        )}
        {product.hasVideo ? (
          <>
            <video controls preload="metadata" title="Verlo no cambia el precio publicado ni crea un pedido." className="max-h-[70vh] w-full rounded-[14px] bg-subtle" src={`/tienda/video/${product.sku}`}>
              Tu navegador no reproduce este video.
            </video>
            <p className="text-xs leading-5 text-muted">Verlo no cambia el precio publicado ni crea un pedido.</p>
          </>
        ) : null}
      </div>
      <p className="mt-3 flex items-center gap-2 text-[11px] text-muted">
        <span aria-hidden="true">▣</span>
        {slides.length > 1
          ? "Fotos del catálogo, completas. Las flechas las pasan en el mismo espacio. Verlas no cambia el precio publicado ni crea un pedido."
          : slides.length === 1
            ? "Foto del catálogo, completa. Amplía para verla mejor. Verla no cambia el precio publicado ni crea un pedido."
            : "Cuando haya foto revisada, aparece aquí."}
      </p>
    </div>
  );
}