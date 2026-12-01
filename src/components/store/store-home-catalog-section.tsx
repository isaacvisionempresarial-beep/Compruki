"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { storeEmptyMessage } from "@/components/store/store-home-shared";
import { StoreHomeCatalogCard } from "@/components/store/store-home-catalog-card";
import { StoreHomeCatalogToolbar } from "@/components/store/store-home-catalog-toolbar";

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
        <div className="elevate-1 mt-3 rounded-[18px] border border-dashed border-line bg-card/80 px-4 py-8 text-center">
          <p className="store-display text-base font-bold tracking-tight">Nada por aquí</p>
          <p className="mt-1 text-sm leading-5 text-muted">{storeEmptyMessage(products.length, category, query)}</p>
          {products.length > 0 && (category !== "todas" || query.trim()) ? (
            <button
              type="button"
              title="Verlos no cambia los precios publicados ni crea un pedido."
              className="mt-4 inline-flex h-10 items-center justify-center rounded-[12px] bg-primary px-4 text-sm font-semibold text-on-dark hover:bg-primary-soft"
              onClick={() => {
                setCategory("todas");
                setQuery("");
              }}
            >
              Ver todos los productos
            </button>
          ) : null}
        </div>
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