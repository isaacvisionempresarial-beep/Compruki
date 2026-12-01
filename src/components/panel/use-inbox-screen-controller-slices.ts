"use client";

import { useInboxScreenActiveThread } from "@/components/panel/use-inbox-screen-active-thread";
import { buildInboxScreenControllerSlicesThreadInput } from "@/components/panel/use-inbox-screen-controller-slices-thread";
import type { UseInboxScreenControllerSlicesInput } from "@/components/panel/use-inbox-screen-controller-slices-types";
import { useInboxScreenNavigation } from "@/components/panel/use-inbox-screen-navigation";
import { useInboxScreenSession } from "@/components/panel/use-inbox-screen-session";

export type { UseInboxScreenControllerSlicesInput } from "@/components/panel/use-inbox-screen-controller-slices-types";

export function useInboxScreenControllerSlices(input: UseInboxScreenControllerSlicesInput) {
  const session = useInboxScreenSession({
    initialConversations: input.initialConversations,
    initialActiveId: input.initialActiveId,
    initialMessages: input.initialMessages,
    initialActiveOrders: input.initialActiveOrders,
    initialActiveOrderExtra: input.initialActiveOrderExtra,
    initialActiveFollowup: input.initialActiveFollowup,
    initialActiveFollowups: input.initialActiveFollowups,
    initialCrmById: input.initialCrmById,
    initialFilter: input.initialFilter,
  });

  const navigation = useInboxScreenNavigation({
    conversations: session.conversations,
    activeId: session.activeId,
    actorUserId: input.actorUserId,
    crmById: session.crmById,
    filterBadges: input.filterBadges,
    filter: session.filter,
    setFilter: session.setFilter,
    stageFilter: session.stageFilter,
    setStageFilter: session.setStageFilter,
    query: session.query,
    panelQuery: session.panelQuery,
    assignees: input.assignees,
    setBundle: session.setBundle,
    setMobilePane: session.setMobilePane,
    setQueueNotice: session.setQueueNotice,
    selectAction: session.actions.selectAction,
    assignAction: session.actions.assignAction,
    sendState: session.actions.sendState,
    openFromNoticeRef: session.openFromNoticeRef,
  });

  const activeThread = useInboxScreenActiveThread(
    buildInboxScreenControllerSlicesThreadInput(input, session, navigation),
  );

  return { session, navigation, activeThread };
}
