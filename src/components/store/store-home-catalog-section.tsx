"use client";
import { StoreHomeCatalogToolbar } from "@/components/store/store-home-catalog-toolbar";
import { StoreHomeCatalogResults } from "@/components/store/store-home-catalog-results";
import { StoreHomeCatalogSectionHeader } from "@/components/store/store-home-catalog-section-header";
import type { StoreHomeCatalogSectionProps } from "@/components/store/store-home-catalog-section-props";
export function StoreHomeCatalogSection({ products, visible, query, setQuery, category, setCategory, categories, hasUncategorized }: StoreHomeCatalogSectionProps) {
  return (
    <section className="min-w-0" aria-labelledby="catalogo-publicado">
      <StoreHomeCatalogSectionHeader products={products} visible={visible} />
      <StoreHomeCatalogToolbar products={products} query={query} setQuery={setQuery} category={category} setCategory={setCategory} categories={categories} hasUncategorized={hasUncategorized} />
      <StoreHomeCatalogResults products={products} visible={visible} category={category} query={query} setCategory={setCategory} setQuery={setQuery} />
    </section>
  );
}
