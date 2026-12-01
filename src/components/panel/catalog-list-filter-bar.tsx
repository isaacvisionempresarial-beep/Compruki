import {
  CATALOG_FILTERS,
  matchesCatalogProduct,
} from "@/components/panel/catalog-screen-shared";
import { CatalogListFilterButton } from "@/components/panel/catalog-list-filter-button";
import type { CatalogListFilterBarProps } from "@/components/panel/catalog-list-filter-bar-props";

export function CatalogListFilterBar({
  searched,
  filter,
  setFilter,
  rowDrift,
  openQuestionCounts,
}: CatalogListFilterBarProps) {
  return (
    <div className="elevate-1 mt-3 rounded-[12px] border border-line bg-card px-3 py-2.5">
      <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Filtrar productos">
        {CATALOG_FILTERS.map((item) => {
          const count = searched.filter((product) =>
            matchesCatalogProduct(
              product,
              item.id,
              rowDrift.has(product.sku),
              openQuestionCounts[product.sku] ?? 0,
            ),
          ).length;
          return (
            <CatalogListFilterButton
              key={item.id}
              label={item.label}
              count={count}
              selected={filter === item.id}
              onSelect={() => setFilter(item.id)}
            />
          );
        })}
      </div>
    </div>
  );
}
