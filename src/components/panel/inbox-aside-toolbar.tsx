"use client";

import { InboxAsideFilterTabs } from "@/components/panel/inbox-aside-filter-tabs";
import { InboxAsideToolbarOpen } from "@/components/panel/inbox-aside-toolbar-open";
import { InboxAsideToolbarQuery } from "@/components/panel/inbox-aside-toolbar-query";
import { InboxAsideToolbarStage } from "@/components/panel/inbox-aside-toolbar-stage";
import { InboxAsideToolbarUnread } from "@/components/panel/inbox-aside-toolbar-unread";
import type { InboxAsideToolbarProps } from "@/components/panel/inbox-aside-toolbar-types";

export type { InboxAsideToolbarProps } from "@/components/panel/inbox-aside-toolbar-types";

export function InboxAsideToolbar({ openAction, opening, query, setQuery, panelQuery, filter, navigateInboxFilter, filterCounts, stageFilter, setStageFilter, unreadTotal, readAction, markingRead }: InboxAsideToolbarProps) {
  return (
    <div className="shrink-0 space-y-1 border-b border-line p-1.5">
      <InboxAsideToolbarOpen openAction={openAction} opening={opening} />
      <InboxAsideToolbarQuery query={query} setQuery={setQuery} panelQuery={panelQuery} />
      <InboxAsideFilterTabs filter={filter} navigateInboxFilter={navigateInboxFilter} filterCounts={filterCounts} />
      <InboxAsideToolbarStage stageFilter={stageFilter} setStageFilter={setStageFilter} />
      <InboxAsideToolbarUnread unreadTotal={unreadTotal} readAction={readAction} markingRead={markingRead} />
    </div>
  );
}
