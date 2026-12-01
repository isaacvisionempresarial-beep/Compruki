import type { UseInboxScreenSessionBundleInput } from "@/components/panel/use-inbox-screen-session-bundle";
import type { useInboxScreenSessionBundleState } from "@/components/panel/use-inbox-screen-session-bundle-state";

type BundleState = ReturnType<typeof useInboxScreenSessionBundleState>;

export function inboxScreenSessionBundleSyncArgs(
  input: UseInboxScreenSessionBundleInput,
  state: BundleState,
) {
  return {
    setBundle: state.setBundle,
    setMobilePane: input.setMobilePane,
    crmQueueAdvanceRef: state.crmQueueAdvanceRef,
    crmTriageAdvanceIntentRef: state.crmTriageAdvanceIntentRef,
    selectState: input.actions.selectState,
    sendState: input.actions.sendState,
    stageState: input.actions.stageState,
    assignState: input.actions.assignState,
    takeOverState: input.actions.takeOverState,
    followState: input.actions.followState,
    resolveFollowState: input.actions.resolveFollowState,
    crmStageState: input.actions.crmStageState,
    crmMetaState: input.actions.crmMetaState,
    crmNoteState: input.actions.crmNoteState,
    renameState: input.actions.renameState,
    openState: input.actions.openState,
    readState: input.actions.readState,
    initialConversations: input.initialConversations,
    initialMessages: input.initialMessages,
    initialActiveId: input.initialActiveId,
    initialActiveOrders: input.initialActiveOrders ?? [],
    initialActiveOrderExtra: input.initialActiveOrderExtra ?? 0,
    initialActiveFollowup: input.initialActiveFollowup ?? null,
    initialActiveFollowups: input.initialActiveFollowups ?? [],
    initialCrmById: input.initialCrmById ?? {},
    activeId: state.bundle.activeId,
    selectAction: input.actions.selectAction,
    activeStampRef: input.activeStampRef,
    prevActiveForStampRef: input.prevActiveForStampRef,
  };
}
