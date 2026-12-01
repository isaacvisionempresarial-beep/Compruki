"use client";

import { InboxAsideConversationList } from "@/components/panel/inbox-aside-conversation-list";
import type { InboxConversationAsideProps } from "@/components/panel/inbox-aside-props";
import { InboxAsideToolbar } from "@/components/panel/inbox-aside-toolbar";

export function InboxAsideShellPanes(props: InboxConversationAsideProps) {
  return (
    <>
      <InboxAsideToolbar
        openAction={props.openAction}
        opening={props.opening}
        query={props.query}
        setQuery={props.setQuery}
        panelQuery={props.panelQuery}
        filter={props.filter}
        navigateInboxFilter={props.navigateInboxFilter}
        filterCounts={props.filterCounts}
        stageFilter={props.stageFilter}
        setStageFilter={props.setStageFilter}
        unreadTotal={props.unreadTotal}
        readAction={props.readAction}
        markingRead={props.markingRead}
      />
      <InboxAsideConversationList
        visible={props.visible}
        conversations={props.conversations}
        crmById={props.crmById}
        activeId={props.activeId}
        nowTick={props.nowTick}
        openConversation={props.openConversation}
        assigneeName={props.assigneeName}
      />
    </>
  );
}