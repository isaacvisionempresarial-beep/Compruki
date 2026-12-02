import type { useInboxScreenSession } from "@/components/panel/use-inbox-screen-session";
import type { InboxScreenControllerThreadActionsSlice } from "@/components/panel/use-inbox-screen-controller-slices-thread-actions-props";

type Session = ReturnType<typeof useInboxScreenSession>;

export function buildInboxScreenControllerSlicesThreadActions({ actions: a }: Session): InboxScreenControllerThreadActionsSlice {
  return {
    selectState: a.selectState, sendState: a.sendState, draftState: a.draftState, resolveFollowState: a.resolveFollowState, crmStageState: a.crmStageState, crmMetaState: a.crmMetaState,
    crmNoteState: a.crmNoteState, openState: a.openState, stageState: a.stageState, assignState: a.assignState, takeOverState: a.takeOverState, renameState: a.renameState,
    followState: a.followState, readState: a.readState, typingAction: a.typingAction, followAction: a.followAction, crmMetaAction: a.crmMetaAction, crmStageAction: a.crmStageAction,
    resolveFollowAction: a.resolveFollowAction, following: a.following, savingCrmMeta: a.savingCrmMeta, movingCrmStage: a.movingCrmStage, resolvingFollow: a.resolvingFollow
  };
}
