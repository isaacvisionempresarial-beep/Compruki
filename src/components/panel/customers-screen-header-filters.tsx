"use client";

import type { BoardFilter } from "@/components/panel/customers-screen-shared";
import type { CustomersScreenHeaderFiltersProps } from "@/components/panel/customers-screen-header-filters-props";
import { customersScreenHeaderFilterTabClass } from "@/components/panel/customers-screen-header-filters-tab-class";

const FILTER_TABS = [
  ["all", "Todos"],
  ["mine", "Míos"],
  ["overdue", "Venc."],
  ["today", "Hoy"],
  ["high", "Alta"],
] as const satisfies ReadonlyArray<[BoardFilter, string]>;

export function CustomersScreenHeaderFilters({
  filterCounts,
  boardFilter,
  setBoardFilter,
}: CustomersScreenHeaderFiltersProps) {
  return (
    <div className="flex flex-wrap gap-1" role="tablist" aria-label="Filtro del tablero">
      {FILTER_TABS.map(([id, label]) => {
        const count = filterCounts[id];
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={boardFilter === id}
            onClick={() => setBoardFilter(id)}
            className={customersScreenHeaderFilterTabClass(id, boardFilter, count)}
          >
            {label}
            <span className="tabular-nums opacity-80">{count}</span>
          </button>
        );
      })}
    </div>
  );
}