"use client";

import { useActionState } from "react";
import { inboxEmptyState as empty } from "@/lib/inbox-shared";
import { useInboxActionsCoreCompose } from "@/components/panel/use-inbox-actions-core-compose";
import {
  assignInboxConversationAction,
  createFollowupFromInboxAction,
  markAllInboxReadAction,
  openInboxByPhoneAction,
  selectInboxConversationAction,
  sendInboxMessageAction,
  takeOverInboxBotAction,
  updateInboxStageAction,
} from "@/server/whatsapp-inbox-actions";

export function useInboxActionsCore() {
  const [selectState, selectAction] = useActionState(selectInboxConversationAction, empty);
  const [sendState, sendAction, sending] = useActionState(sendInboxMessageAction, empty);
  const [stageState, stageAction, staging] = useActionState(updateInboxStageAction, empty);
  const [assignState, assignAction, assigning] = useActionState(assignInboxConversationAction, empty);
  const [takeOverState, takeOverAction, takingOver] = useActionState(takeOverInboxBotAction, empty);
  const [followState, followAction, following] = useActionState(createFollowupFromInboxAction, empty);
  const [openState, openAction, opening] = useActionState(openInboxByPhoneAction, empty);
  const [readState, readAction, markingRead] = useActionState(markAllInboxReadAction, empty);
  const compose = useInboxActionsCoreCompose();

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
    takeOverState,
    takeOverAction,
    takingOver,
    followState,
    followAction,
    following,
    openState,
    openAction,
    opening,
    readState,
    readAction,
    markingRead,
    ...compose,
  };
}