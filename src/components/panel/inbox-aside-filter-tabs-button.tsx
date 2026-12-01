"use client";

import { cx } from "@/lib/cx";
import { inboxAsideFilterTabButtonClassName } from "@/components/panel/inbox-aside-filter-tabs-button-derived";
import type { InboxAsideFilterTabButtonProps } from "@/components/panel/inbox-aside-filter-tabs-button-props";

export function InboxAsideFilterTabButton({
  id,
  label,
  title,
  filter,
  count,
  navigateInboxFilter,
}: InboxAsideFilterTabButtonProps) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={filter === id}
      onClick={() => navigateInboxFilter(id)}
      title={count > 0 ? `${title} (${count})` : title}
      className={inboxAsideFilterTabButtonClassName(id, filter, count)}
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