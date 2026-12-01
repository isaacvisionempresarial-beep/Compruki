"use client";

import { useActionState } from "react";
import { inboxEmptyState as empty } from "@/lib/inbox-shared";
import {
  createFollowupFromInboxAction,
  markAllInboxReadAction,
  openInboxByPhoneAction,
  takeOverInboxBotAction,
} from "@/server/whatsapp-inbox-actions";

export function useInboxActionsCoreStatesMore() {
  const [takeOverState, takeOverAction, takingOver] = useActionState(takeOverInboxBotAction, empty);
  const [followState, followAction, following] = useActionState(createFollowupFromInboxAction, empty);
  const [openState, openAction, opening] = useActionState(openInboxByPhoneAction, empty);
  const [readState, readAction, markingRead] = useActionState(markAllInboxReadAction, empty);
  return {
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
  };
}
