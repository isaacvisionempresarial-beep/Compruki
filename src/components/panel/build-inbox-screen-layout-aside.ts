"use client";

import type { InboxScreenLayoutProps } from "@/components/panel/inbox-screen-layout";
import type { useInboxScreenNavigation } from "@/components/panel/use-inbox-screen-navigation";
import type { useInboxScreenSession } from "@/components/panel/use-inbox-screen-session";

type Session = ReturnType<typeof useInboxScreenSession>; type Navigation = ReturnType<typeof useInboxScreenNavigation>;

export type BuildInboxScreenLayoutAsideInput = { session: Session; navigation: Navigation };

export function buildInboxScreenLayoutAside({ session: s, navigation: n }: BuildInboxScreenLayoutAsideInput): Pick<InboxScreenLayoutProps, "aside"> {
  return { aside: {
    activeId: s.activeId, mobilePane: s.mobilePane, openAction: s.actions.openAction, opening: s.actions.opening, query: s.query, setQuery: s.setQuery, panelQuery: s.panelQuery, filter: s.filter,
    navigateInboxFilter: n.navigateInboxFilter, filterCounts: n.filterCounts, stageFilter: s.stageFilter, setStageFilter: s.setStageFilter, unreadTotal: n.unreadTotal,
    readAction: s.actions.readAction, markingRead: s.actions.markingRead, visible: n.visible, conversations: s.conversations, crmById: s.crmById,
    nowTick: n.nowTick, openConversation: n.openConversation, assigneeName: n.assigneeName,
  } };
}