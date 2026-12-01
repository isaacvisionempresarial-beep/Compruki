import type { CatalogProduct } from "@/lib/catalog";
import { cx } from "@/lib/cx";
import {
  CATALOG_FILTERS,
  matchesCatalogProduct,
  type CatalogFilterId,
} from "@/components/panel/catalog-screen-shared";

export function CatalogListFilterBar({
  searched,
  filter,
  setFilter,
  rowDrift,
  openQuestionCounts,
}: {
  searched: CatalogProduct[];
  filter: CatalogFilterId;
  setFilter: (next: CatalogFilterId) => void;
  rowDrift: Map<string, unknown>;
  openQuestionCounts: Record<string, number>;
}) {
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
          const selectedFilter = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={selectedFilter}
              className={cx(
                "min-h-8 rounded-[8px] px-2.5 text-[12px] font-semibold",
                selectedFilter ? "bg-primary text-on-dark" : "border border-line bg-canvas text-muted",
              )}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
              <span className="ml-1 tabular-nums">{count}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}