"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { StoreHomeCategoryChip } from "@/components/store/store-home-shared";

export function StoreHomeCatalogToolbar({
  products,
  query,
  setQuery,
  category,
  setCategory,
  categories,
  hasUncategorized,
}: {
  products: PublicProduct[];
  query: string;
  setQuery: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  categories: [string, string][];
  hasUncategorized: boolean;
}) {
  return (
    <div className="elevate-1 rounded-[18px] border border-line bg-card p-3">
      <label className="block">
        <span className="sr-only">Buscar producto</span>
        <input
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar por nombre o SKU"
          title="Buscar no cambia los precios publicados ni crea un pedido."
          className="h-10 w-full rounded-[12px] border border-line bg-canvas px-3 text-sm transition-[border-color,box-shadow] focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.14)] focus:outline-none"
        />
      </label>
      {categories.length > 0 ? (
        <div
          className="mt-2.5 flex gap-2 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="radiogroup"
          aria-label="Filtrar por categoría"
        >
          <StoreHomeCategoryChip label="Todas" count={products.length} selected={category === "todas"} onSelect={() => setCategory("todas")} />
          {categories.map(([key, label]) => (
            <StoreHomeCategoryChip
              key={key}
              label={label}
              count={products.filter((product) => product.category.trim().toLocaleLowerCase("es") === key).length}
              selected={category === key}
              onSelect={() => setCategory(key)}
            />
          ))}
          {hasUncategorized ? (
            <StoreHomeCategoryChip
              label="Sin categoría"
              count={products.filter((product) => !product.category.trim()).length}
              selected={category === "sin"}
              onSelect={() => setCategory("sin")}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}