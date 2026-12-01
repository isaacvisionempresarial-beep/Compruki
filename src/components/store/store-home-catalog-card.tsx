"use client";

import Link from "next/link";
import type { PublicProduct } from "@/server/catalog-store";
import { StoreHomeCatalogCardBody } from "@/components/store/store-home-catalog-card-body";
import { StoreHomeCatalogCardMedia } from "@/components/store/store-home-catalog-card-media";

export function StoreHomeCatalogCard({ product, index }: { product: PublicProduct; index: number }) {
  return (
    <li
      className="store-card group elevate-1 overflow-hidden rounded-[18px] border border-line bg-card transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_18px_36px_-20px_rgb(23_26_40/0.35)]"
      style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
    >
      {product.images.length > 1 ? <StoreHomeCatalogCardMedia product={product} /> : null}
      <Link href={`/tienda/producto/${product.sku}`} title="Abrirla no cambia el precio publicado ni crea un pedido." className="block">
        {product.images.length <= 1 ? <StoreHomeCatalogCardMedia product={product} /> : null}
        <StoreHomeCatalogCardBody product={product} />
      </Link>
    </li>
  );
}
