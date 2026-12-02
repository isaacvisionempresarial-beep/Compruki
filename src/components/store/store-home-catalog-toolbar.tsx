"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { StoreHomeCatalogChips } from "@/components/store/store-home-catalog-chips";
import { StoreHomeCatalogSearch } from "@/components/store/store-home-catalog-search";

export function StoreHomeCatalogToolbar({ products, query, setQuery, category, setCategory, categories, hasUncategorized }: {
  products: PublicProduct[]; query: string; setQuery: (value: string) => void; category: string; setCategory: (value: string) => void; categories: [string, string][]; hasUncategorized: boolean;
}) {
  return (
    <div className="elevate-1 rounded-[18px] border border-line bg-card p-3">
      <StoreHomeCatalogSearch query={query} setQuery={setQuery} />
      <StoreHomeCatalogChips products={products} category={category} setCategory={setCategory} categories={categories} hasUncategorized={hasUncategorized} />
    </div>
  );
}
