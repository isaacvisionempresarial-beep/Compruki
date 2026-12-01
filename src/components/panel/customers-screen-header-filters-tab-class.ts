import { cx } from "@/lib/cx";
import type { BoardFilter } from "@/components/panel/customers-screen-shared";

export function customersScreenHeaderFilterTabClass(
  id: BoardFilter,
  boardFilter: BoardFilter,
  count: number,
) {
  return cx(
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
  );
}