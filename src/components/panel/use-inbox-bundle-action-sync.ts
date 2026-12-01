"use client";

import { useInboxBundleActionSyncBasic } from "@/components/panel/use-inbox-bundle-action-sync-basic";
import { useInboxBundleActionSyncCrm } from "@/components/panel/use-inbox-bundle-action-sync-crm";
import type { UseInboxBundleActionSyncInput } from "@/components/panel/use-inbox-bundle-action-sync-types";

/** Aplica cada `*State` de acciones de servidor al bundle local. */
export function useInboxBundleActionSync(input: UseInboxBundleActionSyncInput) {
  useInboxBundleActionSyncBasic({
    setBundle: input.setBundle,
    setMobilePane: input.setMobilePane,
    selectState: input.selectState,
    sendState: input.sendState,
    stageState: input.stageState,
    assignState: input.assignState,
    takeOverState: input.takeOverState,
    renameState: input.renameState,
    openState: input.openState,
    readState: input.readState,
  });

  useInboxBundleActionSyncCrm({
    setBundle: input.setBundle,
    crmQueueAdvanceRef: input.crmQueueAdvanceRef,
    crmTriageAdvanceIntentRef: input.crmTriageAdvanceIntentRef,
    followState: input.followState,
    resolveFollowState: input.resolveFollowState,
    crmStageState: input.crmStageState,
    crmMetaState: input.crmMetaState,
    crmNoteState: input.crmNoteState,
  });
}
