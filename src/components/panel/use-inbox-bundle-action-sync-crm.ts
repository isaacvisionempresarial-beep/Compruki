"use client";

import { useEffect, type Dispatch, type MutableRefObject, type SetStateAction } from "react";
import { bundleFromAction, type InboxBundle } from "@/lib/inbox-shared";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";
import { useInboxBundleActionSyncCrmMeta } from "@/components/panel/use-inbox-bundle-action-sync-crm-meta";

export function useInboxBundleActionSyncCrm({
  setBundle,
  crmQueueAdvanceRef,
  crmTriageAdvanceIntentRef,
  followState,
  resolveFollowState,
  crmStageState,
  crmMetaState,
  crmNoteState,
}: {
  setBundle: Dispatch<SetStateAction<InboxBundle>>;
  crmQueueAdvanceRef: MutableRefObject<(state: InboxActionState, mode: "resolve" | "triage") => void>;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  followState: InboxActionState;
  resolveFollowState: InboxActionState;
  crmStageState: InboxActionState;
  crmMetaState: InboxActionState;
  crmNoteState: InboxActionState;
}) {
  useEffect(() => {
    if (!followState.activeId && !followState.ok && !followState.error) return;
    setBundle((prev) => bundleFromAction(prev, followState, "keep"));
  }, [followState, setBundle]);

  useEffect(() => {
    if (!resolveFollowState.activeId && !resolveFollowState.ok && !resolveFollowState.error) return;
    setBundle((prev) => bundleFromAction(prev, resolveFollowState, "keep"));
    if (resolveFollowState.ok) {
      crmQueueAdvanceRef.current(resolveFollowState, "resolve");
    }
  }, [resolveFollowState, setBundle, crmQueueAdvanceRef]);

  useEffect(() => {
    if (!crmStageState.activeId && !crmStageState.ok && !crmStageState.error) return;
    setBundle((prev) => bundleFromAction(prev, crmStageState, "keep"));
    if (crmStageState.ok && crmTriageAdvanceIntentRef.current) {
      crmTriageAdvanceIntentRef.current = false;
      crmQueueAdvanceRef.current(crmStageState, "triage");
    } else if (crmStageState.ok || crmStageState.error) {
      crmTriageAdvanceIntentRef.current = false;
    }
  }, [crmStageState, setBundle, crmQueueAdvanceRef, crmTriageAdvanceIntentRef]);

  useInboxBundleActionSyncCrmMeta({
    setBundle,
    crmQueueAdvanceRef,
    crmTriageAdvanceIntentRef,
    crmMetaState,
    crmNoteState,
  });
}
