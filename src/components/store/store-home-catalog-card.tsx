"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { StoreHomeCatalogCardLink } from "@/components/store/store-home-catalog-card-link";
import { StoreHomeCatalogCardMedia } from "@/components/store/store-home-catalog-card-media";

export function StoreHomeCatalogCard({ product, index }: { product: PublicProduct; index: number }) {
  return (
    <li className="store-card group elevate-1 overflow-hidden rounded-[18px] border border-line bg-card transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_18px_36px_-20px_rgb(23_26_40/0.35)]" style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}>
      {product.images.length > 1 ? <StoreHomeCatalogCardMedia product={product} /> : null}
      <StoreHomeCatalogCardLink product={product} />
    </li>
  );
}
