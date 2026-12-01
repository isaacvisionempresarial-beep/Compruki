import type { CatalogProduct } from "@/lib/catalog";
import type { CatalogFilterId } from "@/components/panel/catalog-screen-shared";

export type CatalogListFilterBarProps = {
  searched: CatalogProduct[];
  filter: CatalogFilterId;
  setFilter: (next: CatalogFilterId) => void;
  rowDrift: Map<string, unknown>;
  openQuestionCounts: Record<string, number>;
};