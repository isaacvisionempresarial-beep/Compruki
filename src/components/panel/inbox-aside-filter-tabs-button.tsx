"use client";

import { cx } from "@/lib/cx";
import { isCrmNavFilter, type InboxFilterId } from "@/lib/inbox-shared";

export function InboxAsideFilterTabButton({
  id,
  label,
  title,
  filter,
  count,
  navigateInboxFilter,
}: {
  id: InboxFilterId;
  label: string;
  title: string;
  filter: InboxFilterId;
  count: number;
  navigateInboxFilter: (next: InboxFilterId) => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={filter === id}
      onClick={() => navigateInboxFilter(id)}
      title={count > 0 ? `${title} (${count})` : title}
      className={cx(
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
      )}
    >
      <span className="max-w-full truncate text-[9px] font-semibold">{label}</span>
      {count > 0 ? (
        <span
          className={cx(
            "text-[8px] font-bold tabular-nums",
            filter === id ? "text-canvas/80" : "opacity-80",
          )}
        >
          {count}
        </span>
      ) : null}
    </button>
  );
}
