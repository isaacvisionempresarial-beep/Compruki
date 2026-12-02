import { CatalogListFilterBarItems } from "@/components/panel/catalog-list-filter-bar-items";
import type { CatalogListFilterBarProps } from "@/components/panel/catalog-list-filter-bar-props";

export function CatalogListFilterBar(props: CatalogListFilterBarProps) {
  return (
    <div className="elevate-1 mt-3 rounded-[12px] border border-line bg-card px-3 py-2.5">
      <CatalogListFilterBarItems {...props} />
    </div>
  );
}
