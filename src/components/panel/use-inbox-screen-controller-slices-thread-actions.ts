import type { UseInboxScreenActiveThreadInput } from "@/components/panel/use-inbox-screen-active-thread-types";
import type { useInboxScreenSession } from "@/components/panel/use-inbox-screen-session";

type Session = ReturnType<typeof useInboxScreenSession>;

export function buildInboxScreenControllerSlicesThreadActions(
  session: Session,
): Pick<
  UseInboxScreenActiveThreadInput,
  | "selectState"
  | "sendState"
  | "draftState"
  | "resolveFollowState"
  | "crmStageState"
  | "crmMetaState"
  | "crmNoteState"
  | "openState"
  | "stageState"
  | "assignState"
  | "takeOverState"
  | "renameState"
  | "followState"
  | "readState"
  | "typingAction"
  | "followAction"
  | "crmMetaAction"
  | "crmStageAction"
  | "resolveFollowAction"
  | "following"
  | "savingCrmMeta"
  | "movingCrmStage"
  | "resolvingFollow"
> {
  return {
    selectState: session.actions.selectState,
    sendState: session.actions.sendState,
    draftState: session.actions.draftState,
    resolveFollowState: session.actions.resolveFollowState,
    crmStageState: session.actions.crmStageState,
    crmMetaState: session.actions.crmMetaState,
    crmNoteState: session.actions.crmNoteState,
    openState: session.actions.openState,
    stageState: session.actions.stageState,
    assignState: session.actions.assignState,
    takeOverState: session.actions.takeOverState,
    renameState: session.actions.renameState,
    followState: session.actions.followState,
    readState: session.actions.readState,
    typingAction: session.actions.typingAction,
    followAction: session.actions.followAction,
    crmMetaAction: session.actions.crmMetaAction,
    crmStageAction: session.actions.crmStageAction,
    resolveFollowAction: session.actions.resolveFollowAction,
    following: session.actions.following,
    savingCrmMeta: session.actions.savingCrmMeta,
    movingCrmStage: session.actions.movingCrmStage,
    resolvingFollow: session.actions.resolvingFollow,
  };
}
