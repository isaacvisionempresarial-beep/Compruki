"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { StoreHomeCatalogCard } from "@/components/store/store-home-catalog-card";
import { StoreHomeCatalogToolbar } from "@/components/store/store-home-catalog-toolbar";
import { StoreHomeCatalogSectionEmpty } from "@/components/store/store-home-catalog-section-empty";
import { StoreHomeCatalogSectionHeader } from "@/components/store/store-home-catalog-section-header";

export function StoreHomeCatalogSection({
  products,
  visible,
  query,
  setQuery,
  category,
  setCategory,
  categories,
  hasUncategorized,
}: {
  products: PublicProduct[];
  visible: PublicProduct[];
  query: string;
  setQuery: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  categories: [string, string][];
  hasUncategorized: boolean;
}) {
  return (
    <section className="min-w-0" aria-labelledby="catalogo-publicado">
      <StoreHomeCatalogSectionHeader products={products} visible={visible} />

      <StoreHomeCatalogToolbar
        products={products}
        query={query}
        setQuery={setQuery}
        category={category}
        setCategory={setCategory}
        categories={categories}
        hasUncategorized={hasUncategorized}
      />

      {visible.length === 0 ? (
        <StoreHomeCatalogSectionEmpty
          productsLength={products.length}
          category={category}
          query={query}
          setCategory={setCategory}
          setQuery={setQuery}
        />
      ) : (
        <ul className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-2 xl:grid-cols-3">
          {visible.map((product, index) => (
            <StoreHomeCatalogCard key={product.id} product={product} index={index} />
          ))}
        </ul>
      )}
    </section>
  );
}
