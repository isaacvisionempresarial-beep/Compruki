"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { StoreHomeCatalogCard } from "@/components/store/store-home-catalog-card";
import { StoreHomeCatalogToolbar } from "@/components/store/store-home-catalog-toolbar";
import { StoreHomeCatalogSectionEmpty } from "@/components/store/store-home-catalog-section-empty";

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
      <div className="mb-2 flex flex-wrap items-end justify-between gap-2 px-0.5">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Catálogo</p>
          <h2 id="catalogo-publicado" className="mt-0.5 scroll-mt-24 text-base font-bold">
            Productos
          </h2>
          <p className="mt-0.5 max-w-xl text-[11px] leading-4 text-muted">
            Solo lo publicado. Ver una ficha no crea pedido ni cambia el precio.
          </p>
        </div>
        <p className="text-sm font-semibold text-muted tabular-nums">
          {visible.length} de {products.length}
        </p>
      </div>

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
