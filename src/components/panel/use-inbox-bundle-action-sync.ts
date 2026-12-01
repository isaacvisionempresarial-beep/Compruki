"use client";

import { useInboxBundleActionSyncBasic } from "@/components/panel/use-inbox-bundle-action-sync-basic";
import { useInboxBundleActionSyncCrm } from "@/components/panel/use-inbox-bundle-action-sync-crm";
import type { Dispatch, MutableRefObject, SetStateAction } from "react";
import type { InboxBundle } from "@/lib/inbox-shared";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

/** Aplica cada `*State` de acciones de servidor al bundle local. */
export function useInboxBundleActionSync({
  setBundle,
  setMobilePane,
  crmQueueAdvanceRef,
  crmTriageAdvanceIntentRef,
  selectState,
  sendState,
  stageState,
  assignState,
  takeOverState,
  followState,
  resolveFollowState,
  crmStageState,
  crmMetaState,
  crmNoteState,
  renameState,
  openState,
  readState,
}: {
  setBundle: Dispatch<SetStateAction<InboxBundle>>;
  setMobilePane: Dispatch<SetStateAction<"list" | "thread">>;
  crmQueueAdvanceRef: MutableRefObject<(state: InboxActionState, mode: "resolve" | "triage") => void>;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  selectState: InboxActionState;
  sendState: InboxActionState;
  stageState: InboxActionState;
  assignState: InboxActionState;
  takeOverState: InboxActionState;
  followState: InboxActionState;
  resolveFollowState: InboxActionState;
  crmStageState: InboxActionState;
  crmMetaState: InboxActionState;
  crmNoteState: InboxActionState;
  renameState: InboxActionState;
  openState: InboxActionState;
  readState: InboxActionState;
}) {
  useInboxBundleActionSyncBasic({
    setBundle,
    setMobilePane,
    selectState,
    sendState,
    stageState,
    assignState,
    takeOverState,
    renameState,
    openState,
    readState,
  });

  useInboxBundleActionSyncCrm({
    setBundle,
    crmQueueAdvanceRef,
    crmTriageAdvanceIntentRef,
    followState,
    resolveFollowState,
    crmStageState,
    crmMetaState,
    crmNoteState,
  });
}