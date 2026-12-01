"use client";

import { useActionState } from "react";
import { inboxEmptyState as empty } from "@/lib/inbox-shared";
import {
  moveInboxFollowupStageAction,
  resolveInboxFollowupAction,
  updateInboxFollowupMetaAction,
  updateInboxFollowupNoteAction,
} from "@/server/whatsapp-inbox-actions";

export function useInboxActionsCrm() {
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
