"use client";

import { useRouter } from "next/navigation";
import type { PublicProduct } from "@/server/catalog-store";
import { PhotoCarousel } from "@/components/photo-carousel";
import { CatalogPhoto } from "@/components/store/product-thumb";

export function StoreHomeCatalogCardMedia({ product }: { product: PublicProduct }) {
  const router = useRouter();

  if (product.images.length > 1) {
    return (
      <PhotoCarousel
        slides={product.images.map((image, imageIndex) => ({
          key: image.id,
          src: `/tienda/imagen/${product.sku}?m=${image.id}`,
          alt: imageIndex === 0 ? product.title : "",
        }))}
        label={`Fotos de ${product.title}`}
        frameClassName="h-36 w-full bg-subtle sm:h-40"
        roundedClassName="rounded-none"
        compact
        openLabel={`Ver ${product.title}`}
        openTitle="Abrirla no cambia el precio publicado ni crea un pedido."
        onOpen={() => router.push(`/tienda/producto/${product.sku}`)}
      />
    );
  }

  if (product.hasImage) {
    return (
      <CatalogPhoto
        sku={product.sku}
        alt={product.title}
        frameClassName="h-36 bg-subtle sm:h-40"
        imgClassName="h-36 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] sm:h-40"
        note=""
      />
    );
  }

  if (product.images.length === 0) {
    return (
      <div className="grid h-36 place-items-center bg-gradient-to-br from-subtle to-accent-tint/40 px-3 text-center sm:h-40">
        <span>
          <span className="store-display block text-sm font-bold text-muted">Sin foto</span>
          <span className="mt-1 block text-[11px] leading-4 text-muted">El precio publicado no cambia.</span>
        </span>
      </div>
    );
  }

  return null;
}
