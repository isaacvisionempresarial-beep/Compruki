"use client";

import { InboxAsideFilterTabButton } from "@/components/panel/inbox-aside-filter-tabs-button";
import { INBOX_ASIDE_FILTER_GROUPS } from "@/components/panel/inbox-aside-filter-tabs-groups";
import { cx } from "@/lib/cx";
import type { InboxFilterId } from "@/lib/inbox-shared";

export function InboxAsideFilterTabsGroup({
  group,
  filter,
  navigateInboxFilter,
  filterCounts,
}: {
  group: (typeof INBOX_ASIDE_FILTER_GROUPS)[number];
  filter: InboxFilterId;
  navigateInboxFilter: (next: InboxFilterId) => void;
  filterCounts: Record<InboxFilterId, number>;
}) {
  return (
    <div className="space-y-0.5">
      <p className="px-0.5 text-[9px] font-bold tracking-wide text-muted uppercase">{group.label}</p>
      <div
        className={cx("grid gap-0.5", group.label === "Chat" ? "grid-cols-4" : "grid-cols-5")}
        role="tablist"
        aria-label={`Filtro ${group.label}`}
      >
        {group.items.map(([id, label, title]) => (
          <InboxAsideFilterTabButton
            key={id}
            id={id}
            label={label}
            title={title}
            filter={filter}
            count={filterCounts[id]}
            navigateInboxFilter={navigateInboxFilter}
          />
        ))}
      </div>
    </div>
  );
}
