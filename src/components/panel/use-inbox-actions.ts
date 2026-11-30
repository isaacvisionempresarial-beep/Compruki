"use client";

import { useActionState } from "react";
import { inboxEmptyState as empty } from "@/lib/inbox-shared";
import {
  assignInboxConversationAction,
  createFollowupFromInboxAction,
  draftInboxReplyAction,
  markAllInboxReadAction,
  moveInboxFollowupStageAction,
  openInboxByPhoneAction,
  renameInboxContactAction,
  resolveInboxFollowupAction,
  selectInboxConversationAction,
  sendInboxMessageAction,
  signalInboxTypingAction,
  takeOverInboxBotAction,
  updateInboxFollowupMetaAction,
  updateInboxFollowupNoteAction,
  updateInboxStageAction,
} from "@/server/whatsapp-inbox-actions";

/** Todos los useActionState del Inbox en un solo sitio. */
export function useInboxActions() {
  const [selectState, selectAction] = useActionState(selectInboxConversationAction, empty);
  const [sendState, sendAction, sending] = useActionState(sendInboxMessageAction, empty);
  const [stageState, stageAction, staging] = useActionState(updateInboxStageAction, empty);
  const [assignState, assignAction, assigning] = useActionState(assignInboxConversationAction, empty);
  const [takeOverState, takeOverAction, takingOver] = useActionState(takeOverInboxBotAction, empty);
  const [followState, followAction, following] = useActionState(createFollowupFromInboxAction, empty);
  const [openState, openAction, opening] = useActionState(openInboxByPhoneAction, empty);
  const [readState, readAction, markingRead] = useActionState(markAllInboxReadAction, empty);
  const [renameState, renameAction, renaming] = useActionState(renameInboxContactAction, empty);
  const [, typingAction] = useActionState(signalInboxTypingAction, empty);
  const [draftState, draftAction, drafting] = useActionState(draftInboxReplyAction, empty);
  const [resolveFollowState, resolveFollowAction, resolvingFollow] = useActionState(
    resolveInboxFollowupAction,
    empty,
  );
  const [crmStageState, crmStageAction, movingCrmStage] = useActionState(
    moveInboxFollowupStageAction,
    empty,
  );
  const [crmMetaState, crmMetaAction, savingCrmMeta] = useActionState(
    updateInboxFollowupMetaAction,
    empty,
  );
  const [crmNoteState, crmNoteAction, savingCrmNote] = useActionState(
    updateInboxFollowupNoteAction,
    empty,
  );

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
    renameState,
    renameAction,
    renaming,
    typingAction,
    draftState,
    draftAction,
    drafting,
    resolveFollowState,
    resolveFollowAction,
    resolvingFollow,
    crmStageState,
    crmStageAction,
    movingCrmStage,
    crmMetaState,
    crmMetaAction,
    savingCrmMeta,
    crmNoteState,
    crmNoteAction,
    savingCrmNote,
  };
}
