"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { StoreHomeCatalogSection } from "@/components/store/store-home-catalog-section";
import { StoreHomeHowToSection } from "@/components/store/store-home-how-to-section";
import { useStoreHomeFilters } from "@/components/store/store-home-filters";

export function StoreHomeMain({ products }: { products: PublicProduct[] }) {
  const filters = useStoreHomeFilters(products);

  return (
    <div className="store-rise grid gap-3 lg:grid-cols-[minmax(14.5rem,16.5rem)_minmax(0,1fr)] lg:items-start" style={{ animationDelay: "140ms" }}>
      <StoreHomeHowToSection />
      <StoreHomeCatalogSection products={products} {...filters} />
    </div>
  );
}
