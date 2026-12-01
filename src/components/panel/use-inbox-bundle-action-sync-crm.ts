"use client";

import { useEffect } from "react";
import { bundleFromAction } from "@/lib/inbox-shared";
import { useInboxBundleActionSyncCrmMeta } from "@/components/panel/use-inbox-bundle-action-sync-crm-meta";
import type { UseInboxBundleActionSyncCrmProps } from "@/components/panel/use-inbox-bundle-action-sync-crm-props";

export function useInboxBundleActionSyncCrm({
  setBundle,
  crmQueueAdvanceRef,
  crmTriageAdvanceIntentRef,
  followState,
  resolveFollowState,
  crmStageState,
  crmMetaState,
  crmNoteState,
}: UseInboxBundleActionSyncCrmProps) {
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