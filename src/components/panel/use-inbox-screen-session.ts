"use client";

import { useInboxScreenSessionActions } from "@/components/panel/use-inbox-screen-session-actions";
import { useInboxScreenSessionBundle } from "@/components/panel/use-inbox-screen-session-bundle";
import { useInboxScreenSessionUiState } from "@/components/panel/use-inbox-screen-session-ui-state";
import type { UseInboxScreenSessionInput } from "@/components/panel/use-inbox-screen-session-props";

export type { UseInboxScreenSessionInput } from "@/components/panel/use-inbox-screen-session-props";

export function useInboxScreenSession({
  initialConversations,
  initialActiveId,
  initialMessages,
  initialActiveOrders = [],
  initialActiveOrderExtra = 0,
  initialActiveFollowup = null,
  initialActiveFollowups = [],
  initialCrmById = {},
  initialFilter = "all",
}: UseInboxScreenSessionInput) {
  const actions = useInboxScreenSessionActions();
  const ui = useInboxScreenSessionUiState({ initialActiveId, initialFilter });
  const bundleSlice = useInboxScreenSessionBundle({
    actions,
    initialConversations,
    initialActiveId,
    initialMessages,
    initialActiveOrders,
    initialActiveOrderExtra,
    initialActiveFollowup,
    initialActiveFollowups,
    initialCrmById,
    activeStampRef: ui.activeStampRef,
    prevActiveForStampRef: ui.prevActiveForStampRef,
    setMobilePane: ui.setMobilePane,
  });

  return {
    actions,
    ...ui,
    ...bundleSlice,
  };
}