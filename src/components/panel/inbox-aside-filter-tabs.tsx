"use client";

import { InboxAsideFilterTabsGroup } from "@/components/panel/inbox-aside-filter-tabs-group";
import { INBOX_ASIDE_FILTER_GROUPS } from "@/components/panel/inbox-aside-filter-tabs-groups";
import type { InboxFilterId } from "@/lib/inbox-shared";

export function InboxAsideFilterTabs({
  filter,
  navigateInboxFilter,
  filterCounts,
}: {
  filter: InboxFilterId;
  navigateInboxFilter: (next: InboxFilterId) => void;
  filterCounts: Record<InboxFilterId, number>;
}) {
  return (
    <>
      {INBOX_ASIDE_FILTER_GROUPS.map((group) => (
        <InboxAsideFilterTabsGroup
          key={group.label}
          group={group}
          filter={filter}
          navigateInboxFilter={navigateInboxFilter}
          filterCounts={filterCounts}
        />
      ))}
    </>
  );
}
