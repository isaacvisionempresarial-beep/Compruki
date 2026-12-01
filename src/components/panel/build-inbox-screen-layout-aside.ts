"use client";

import type { InboxScreenLayoutProps } from "@/components/panel/inbox-screen-layout";
import type { useInboxScreenNavigation } from "@/components/panel/use-inbox-screen-navigation";
import type { useInboxScreenSession } from "@/components/panel/use-inbox-screen-session";

type Session = ReturnType<typeof useInboxScreenSession>;
type Navigation = ReturnType<typeof useInboxScreenNavigation>;

export type BuildInboxScreenLayoutAsideInput = {
  session: Session;
  navigation: Navigation;
};

export function buildInboxScreenLayoutAside({
  session,
  navigation,
}: BuildInboxScreenLayoutAsideInput): Pick<InboxScreenLayoutProps, "aside"> {
  const { actions } = session;

  return {
    aside: {
      activeId: session.activeId,
      mobilePane: session.mobilePane,
      openAction: actions.openAction,
      opening: actions.opening,
      query: session.query,
      setQuery: session.setQuery,
      panelQuery: session.panelQuery,
      filter: session.filter,
      navigateInboxFilter: navigation.navigateInboxFilter,
      filterCounts: navigation.filterCounts,
      stageFilter: session.stageFilter,
      setStageFilter: session.setStageFilter,
      unreadTotal: navigation.unreadTotal,
      readAction: actions.readAction,
      markingRead: actions.markingRead,
      visible: navigation.visible,
      conversations: session.conversations,
      crmById: session.crmById,
      nowTick: navigation.nowTick,
      openConversation: navigation.openConversation,
      assigneeName: navigation.assigneeName,
    },
  };
}