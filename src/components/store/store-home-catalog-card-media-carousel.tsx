"use client";
import { useRouter } from "next/navigation";
import type { PublicProduct } from "@/server/catalog-store";
import { PhotoCarousel } from "@/components/photo-carousel";
export function StoreHomeCatalogCardMediaCarousel({ product }: { product: PublicProduct }) {
  const router = useRouter();
  return (
    <PhotoCarousel slides={product.images.map((image, imageIndex) => ({ key: image.id, src: `/tienda/imagen/${product.sku}?m=${image.id}`, alt: imageIndex === 0 ? product.title : "" }))}
      label={`Fotos de ${product.title}`} frameClassName="h-36 w-full bg-subtle sm:h-40" roundedClassName="rounded-none" compact openLabel={`Ver ${product.title}`}
      openTitle="Abrirla no cambia el precio publicado ni crea un pedido." onOpen={() => router.push(`/tienda/producto/${product.sku}`)} />
  );
}
