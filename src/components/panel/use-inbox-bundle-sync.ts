"use client";

import { useInboxBundleActionSync } from "@/components/panel/use-inbox-bundle-action-sync";
import { useInboxBundleReconcile } from "@/components/panel/use-inbox-bundle-reconcile";
import type { UseInboxBundleSyncInput } from "@/components/panel/use-inbox-bundle-sync-input";

/** Sincroniza el bundle local con cada acción de servidor + poll del hilo activo. */
export function useInboxBundleSync(input: UseInboxBundleSyncInput) {
  useInboxBundleActionSync({
    setBundle: input.setBundle,
    setMobilePane: input.setMobilePane,
    crmQueueAdvanceRef: input.crmQueueAdvanceRef,
    crmTriageAdvanceIntentRef: input.crmTriageAdvanceIntentRef,
    selectState: input.selectState,
    sendState: input.sendState,
    stageState: input.stageState,
    assignState: input.assignState,
    takeOverState: input.takeOverState,
    followState: input.followState,
    resolveFollowState: input.resolveFollowState,
    crmStageState: input.crmStageState,
    crmMetaState: input.crmMetaState,
    crmNoteState: input.crmNoteState,
    renameState: input.renameState,
    openState: input.openState,
    readState: input.readState,
  });

  useInboxBundleReconcile({
    setBundle: input.setBundle,
    initialConversations: input.initialConversations,
    initialMessages: input.initialMessages,
    initialActiveId: input.initialActiveId,
    initialActiveOrders: input.initialActiveOrders,
    initialActiveOrderExtra: input.initialActiveOrderExtra,
    initialActiveFollowup: input.initialActiveFollowup,
    initialActiveFollowups: input.initialActiveFollowups,
    initialCrmById: input.initialCrmById,
    activeId: input.activeId,
    selectAction: input.selectAction,
    activeStampRef: input.activeStampRef,
    prevActiveForStampRef: input.prevActiveForStampRef,
  });
}