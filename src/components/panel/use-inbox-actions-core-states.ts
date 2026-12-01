"use client";

import { useActionState } from "react";
import { inboxEmptyState as empty } from "@/lib/inbox-shared";
import { useInboxActionsCoreStatesMore } from "@/components/panel/use-inbox-actions-core-states-more";
import {
  assignInboxConversationAction,
  selectInboxConversationAction,
  sendInboxMessageAction,
  updateInboxStageAction,
} from "@/server/whatsapp-inbox-actions";

export function useInboxActionsCoreStates() {
  const [selectState, selectAction] = useActionState(selectInboxConversationAction, empty);
  const [sendState, sendAction, sending] = useActionState(sendInboxMessageAction, empty);
  const [stageState, stageAction, staging] = useActionState(updateInboxStageAction, empty);
  const [assignState, assignAction, assigning] = useActionState(assignInboxConversationAction, empty);
  const more = useInboxActionsCoreStatesMore();
  return {
    selectState,
    selectAction,
    sendState,
    sendAction,
    sending,
    stageState,
    stageAction,
    staging,
    assignState,
    assignAction,
    assigning,
    ...more,
  };
}
