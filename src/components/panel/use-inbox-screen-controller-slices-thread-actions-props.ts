import type { UseInboxScreenActiveThreadInput } from "@/components/panel/use-inbox-screen-active-thread-types";

export type InboxScreenControllerThreadActionsSlice = Pick<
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
>;