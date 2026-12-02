"use client";
import type { PublicProduct } from "@/server/catalog-store";
import { CatalogPhoto } from "@/components/store/product-thumb";
import { StoreHomeCatalogCardMediaCarousel } from "@/components/store/store-home-catalog-card-media-carousel";
export function StoreHomeCatalogCardMedia({ product }: { product: PublicProduct }) {
  if (product.images.length > 1) return <StoreHomeCatalogCardMediaCarousel product={product} />;
  if (product.hasImage) return <CatalogPhoto sku={product.sku} alt={product.title} frameClassName="h-36 bg-subtle sm:h-40" imgClassName="h-36 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] sm:h-40" note="" />;
  if (product.images.length === 0) return <div className="grid h-36 place-items-center bg-gradient-to-br from-subtle to-accent-tint/40 px-3 text-center sm:h-40"><span><span className="store-display block text-sm font-bold text-muted">Sin foto</span><span className="mt-1 block text-[11px] leading-4 text-muted">El precio publicado no cambia.</span></span></div>;
  return null; }
