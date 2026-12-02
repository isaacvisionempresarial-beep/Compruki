"use client";
import type { PublicProduct } from "@/server/catalog-store";
import { StoreHomeCatalogCard } from "@/components/store/store-home-catalog-card";
import { StoreHomeCatalogSectionEmpty } from "@/components/store/store-home-catalog-section-empty";
type Props = { products: PublicProduct[]; visible: PublicProduct[]; category: string; query: string; setCategory: (value: string) => void; setQuery: (value: string) => void };
export function StoreHomeCatalogResults({ products, visible, category, query, setCategory, setQuery }: Props) {
  if (visible.length === 0) return <StoreHomeCatalogSectionEmpty productsLength={products.length} category={category} query={query} setCategory={setCategory} setQuery={setQuery} />;
  return (
    <ul className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-2 xl:grid-cols-3">
      {visible.map((product, index) => <StoreHomeCatalogCard key={product.id} product={product} index={index} />)}
    </ul>
  );
}
