"use client";

import { cx } from "@/lib/cx";
import type { BoardFilter } from "@/components/panel/customers-screen-shared";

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
}: {
  filterCounts: {
    all: number;
    mine: number;
    overdue: number;
    today: number;
    high: number;
  };
  boardFilter: BoardFilter;
  setBoardFilter: (value: BoardFilter) => void;
}) {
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
            className={cx(
              "inline-flex h-7 items-center gap-1 rounded-[6px] px-2 text-[11px] font-semibold",
              boardFilter === id
                ? id === "overdue"
                  ? "bg-danger text-canvas"
                  : id === "today" || id === "high"
                    ? "bg-warning text-canvas"
                    : "bg-ink text-canvas"
                : id === "overdue" && count > 0
                  ? "bg-danger-tint text-danger"
                  : (id === "today" || id === "high") && count > 0
                    ? "bg-warning-tint text-warning"
                    : "bg-subtle text-muted hover:text-ink",
            )}
          >
            {label}
            <span className="tabular-nums opacity-80">{count}</span>
          </button>
        );
      })}
    </div>
  );
}