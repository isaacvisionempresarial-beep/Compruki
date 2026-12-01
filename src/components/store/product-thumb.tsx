"use client";

import { PhotoCarousel } from "@/components/photo-carousel";
import { CatalogPhoto } from "@/components/store/catalog-photo";

export { CatalogPhoto } from "@/components/store/catalog-photo";

export function ProductThumb({ sku, show }: { sku: string; show: boolean }) {
  if (!show) return null;
  return (
    <CatalogPhoto
      sku={sku}
      alt=""
      title="Verla no cambia el precio publicado ni crea un pedido."
      frameClassName="h-12 w-12 shrink-0 rounded-[10px]"
      imgClassName="h-12 w-12 rounded-[10px] bg-canvas object-contain"
    />
  );
}

export function LinePhotos({
  sku,
  title,
  images,
}: {
  sku: string;
  title: string;
  images: { id: string }[];
}) {
  if (images.length < 2) return null;
  return (
    <PhotoCarousel
      slides={images.map((image, index) => ({
        key: image.id,
        src: `/tienda/imagen/${sku}?m=${image.id}`,
        alt: index === 0 ? title : "",
      }))}
      label={`Fotos de ${title}`}
      frameClassName="h-32 w-full"
      roundedClassName="rounded-[10px]"
      compact
    />
  );
}
