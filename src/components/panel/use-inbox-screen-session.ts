"use client";

import { useInboxScreenSessionActions } from "@/components/panel/use-inbox-screen-session-actions";
import { useInboxScreenSessionBundle } from "@/components/panel/use-inbox-screen-session-bundle";
import { useInboxScreenSessionUiState } from "@/components/panel/use-inbox-screen-session-ui-state";
import { type PhoneFollowupChip, type PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import { type InboxFilterId as FilterId } from "@/lib/inbox-shared";

export type UseInboxScreenSessionInput = {
  initialConversations: InboxConversation[];
  initialActiveId: string | null;
  initialMessages: InboxMessage[];
  initialActiveOrders?: PhoneOrderChip[];
  initialActiveOrderExtra?: number;
  initialActiveFollowup?: PhoneFollowupChip | null;
  initialActiveFollowups?: PhoneFollowupChip[];
  initialCrmById?: Record<string, PhoneFollowupChip>;
  initialFilter?: FilterId;
};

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