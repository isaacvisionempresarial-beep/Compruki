"use client";

import { cx } from "@/lib/cx";
import { InboxAsideConversationList } from "@/components/panel/inbox-aside-conversation-list";
import type { InboxConversationAsideProps } from "@/components/panel/inbox-aside-props";
import { InboxAsideToolbar } from "@/components/panel/inbox-aside-toolbar";

export function InboxConversationAside({
  activeId,
  mobilePane,
  openAction,
  opening,
  query,
  setQuery,
  panelQuery,
  filter,
  navigateInboxFilter,
  filterCounts,
  stageFilter,
  setStageFilter,
  unreadTotal,
  readAction,
  markingRead,
  visible,
  conversations,
  crmById,
  nowTick,
  openConversation,
  assigneeName,
}: InboxConversationAsideProps) {
  return (
    <aside
      className={cx(
        "elevate-1 min-h-0 flex-col overflow-hidden rounded-[12px] border border-line bg-card",
        activeId && mobilePane === "thread" ? "hidden lg:flex" : "flex",
      )}
    >
      <InboxAsideToolbar
        openAction={openAction}
        opening={opening}
        query={query}
        setQuery={setQuery}
        panelQuery={panelQuery}
        filter={filter}
        navigateInboxFilter={navigateInboxFilter}
        filterCounts={filterCounts}
        stageFilter={stageFilter}
        setStageFilter={setStageFilter}
        unreadTotal={unreadTotal}
        readAction={readAction}
        markingRead={markingRead}
      />
      <InboxAsideConversationList
        visible={visible}
        conversations={conversations}
        crmById={crmById}
        activeId={activeId}
        nowTick={nowTick}
        openConversation={openConversation}
        assigneeName={assigneeName}
      />
    </aside>
  );
}
