"use client";

import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
import { type InboxFilterId, type InboxStageFilter } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { InboxAsideConversationList } from "@/components/panel/inbox-aside-conversation-list";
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
}: {
  activeId: string | null;
  mobilePane: "list" | "thread";
  openAction: (payload: FormData) => void;
  opening: boolean;
  query: string;
  setQuery: (value: string) => void;
  panelQuery: string;
  filter: InboxFilterId;
  navigateInboxFilter: (next: InboxFilterId) => void;
  filterCounts: Record<InboxFilterId, number>;
  stageFilter: InboxStageFilter;
  setStageFilter: (value: InboxStageFilter) => void;
  unreadTotal: number;
  readAction: (payload: FormData) => void;
  markingRead: boolean;
  visible: InboxConversation[];
  conversations: InboxConversation[];
  crmById: Record<string, PhoneFollowupChip>;
  nowTick: number;
  openConversation: (conversationId: string, opts?: { claimIfFree?: boolean }) => void;
  assigneeName: (userId: string) => string;
}) {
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