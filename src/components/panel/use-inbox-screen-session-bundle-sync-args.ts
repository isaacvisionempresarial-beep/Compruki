import type { UseInboxScreenSessionBundleInput } from "@/components/panel/use-inbox-screen-session-bundle";
import type { useInboxScreenSessionBundleState } from "@/components/panel/use-inbox-screen-session-bundle-state";

type BundleState = ReturnType<typeof useInboxScreenSessionBundleState>;

export function inboxScreenSessionBundleSyncArgs(input: UseInboxScreenSessionBundleInput, state: BundleState) {
  const a = input.actions;
  return {
    setBundle: state.setBundle,
    setMobilePane: input.setMobilePane,
    crmQueueAdvanceRef: state.crmQueueAdvanceRef,
    crmTriageAdvanceIntentRef: state.crmTriageAdvanceIntentRef,
    selectState: a.selectState, sendState: a.sendState, stageState: a.stageState,
    assignState: a.assignState, takeOverState: a.takeOverState, followState: a.followState,
    resolveFollowState: a.resolveFollowState, crmStageState: a.crmStageState,
    crmMetaState: a.crmMetaState, crmNoteState: a.crmNoteState,
    renameState: a.renameState, openState: a.openState, readState: a.readState,
    initialConversations: input.initialConversations,
    initialMessages: input.initialMessages,
    initialActiveId: input.initialActiveId,
    initialActiveOrders: input.initialActiveOrders ?? [],
    initialActiveOrderExtra: input.initialActiveOrderExtra ?? 0,
    initialActiveFollowup: input.initialActiveFollowup ?? null,
    initialActiveFollowups: input.initialActiveFollowups ?? [],
    initialCrmById: input.initialCrmById ?? {},
    activeId: state.bundle.activeId,
    selectAction: a.selectAction,
    activeStampRef: input.activeStampRef,
    prevActiveForStampRef: input.prevActiveForStampRef,
  };
}
