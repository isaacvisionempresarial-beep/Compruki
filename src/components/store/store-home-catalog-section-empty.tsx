"use client";

import { storeEmptyMessage } from "@/components/store/store-home-shared";

export function StoreHomeCatalogSectionEmpty({
  productsLength,
  category,
  query,
  setCategory,
  setQuery,
}: {
  productsLength: number;
  category: string;
  query: string;
  setCategory: (value: string) => void;
  setQuery: (value: string) => void;
}) {
  return (
    <div className="elevate-1 mt-3 rounded-[18px] border border-dashed border-line bg-card/80 px-4 py-8 text-center">
      <p className="store-display text-base font-bold tracking-tight">Nada por aquí</p>
      <p className="mt-1 text-sm leading-5 text-muted">{storeEmptyMessage(productsLength, category, query)}</p>
      {productsLength > 0 && (category !== "todas" || query.trim()) ? (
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
  );
}
