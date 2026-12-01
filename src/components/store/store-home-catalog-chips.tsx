"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { StoreHomeCategoryChip } from "@/components/store/store-home-shared";

export function StoreHomeCatalogChips({
  products,
  category,
  setCategory,
  categories,
  hasUncategorized,
}: {
  products: PublicProduct[];
  category: string;
  setCategory: (value: string) => void;
  categories: [string, string][];
  hasUncategorized: boolean;
}) {
  if (categories.length === 0) return null;
  return (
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
  );
}
