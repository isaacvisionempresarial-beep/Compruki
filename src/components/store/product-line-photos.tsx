"use client";
import { PhotoCarousel } from "@/components/photo-carousel";
export function LinePhotos({ sku, title, images }: { sku: string; title: string; images: { id: string }[] }) {
  if (images.length < 2) return null;
  return (
    <PhotoCarousel slides={images.map((image, index) => ({ key: image.id, src: `/tienda/imagen/${sku}?m=${image.id}`, alt: index === 0 ? title : "" }))}
      label={`Fotos de ${title}`} frameClassName="h-32 w-full" roundedClassName="rounded-[10px]" compact />
  );
}
