"use client";
import { CatalogPhoto } from "@/components/store/catalog-photo";
export { CatalogPhoto } from "@/components/store/catalog-photo";
export { LinePhotos } from "@/components/store/product-line-photos";
export function ProductThumb({ sku, show }: { sku: string; show: boolean }) {
  if (!show) return null;
  return (
    <CatalogPhoto sku={sku} alt="" title="Verla no cambia el precio publicado ni crea un pedido."
      frameClassName="h-12 w-12 shrink-0 rounded-[10px]" imgClassName="h-12 w-12 rounded-[10px] bg-canvas object-contain" />
  );
}
