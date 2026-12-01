import { cx } from "@/lib/cx";
import { isCrmNavFilter, type InboxFilterId } from "@/lib/inbox-shared";

export function inboxAsideFilterTabButtonClassName(
  id: InboxFilterId,
  filter: InboxFilterId,
  count: number,
): string {
  return cx(
    "flex h-7 min-w-0 flex-col items-center justify-center rounded-[5px] px-0.5 leading-none",
    filter === id
      ? id === "urgent" || id === "overdue"
        ? "bg-danger text-canvas"
        : id === "template" || id === "bot" || isCrmNavFilter(id)
          ? "bg-warning text-canvas"
          : "bg-ink text-canvas"
      : id === "urgent" && count > 0
        ? "bg-danger-tint text-danger"
        : id === "overdue" && count > 0
          ? "bg-danger-tint text-danger"
          : (id === "template" || id === "bot" || isCrmNavFilter(id)) && count > 0
            ? "bg-warning-tint text-warning"
            : "bg-subtle text-muted hover:text-ink",
  );
}