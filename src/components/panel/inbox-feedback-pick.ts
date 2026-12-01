import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

export type InboxFeedbackStates = {
  bootError: string | null;
  sendState: InboxActionState;
  draftState: InboxActionState;
  resolveFollowState: InboxActionState;
  crmStageState: InboxActionState;
  crmMetaState: InboxActionState;
  crmNoteState: InboxActionState;
  openState: InboxActionState;
  stageState: InboxActionState;
  assignState: InboxActionState;
  takeOverState: InboxActionState;
  renameState: InboxActionState;
  followState: InboxActionState;
  readState: InboxActionState;
  selectState: InboxActionState;
};

export function pickInboxFeedbackError(input: InboxFeedbackStates) {
  return (
    input.sendState.error ||
    input.draftState.error ||
    input.resolveFollowState.error ||
    input.crmStageState.error ||
    input.crmMetaState.error ||
    input.crmNoteState.error ||
    input.bootError ||
    input.openState.error ||
    input.stageState.error ||
    input.assignState.error ||
    input.takeOverState.error ||
    input.renameState.error ||
    input.followState.error ||
    input.readState.error ||
    input.selectState.error
  );
}

export function pickInboxFeedbackOk(input: InboxFeedbackStates) {
  return (
    input.sendState.ok ||
    input.draftState.ok ||
    input.resolveFollowState.ok ||
    input.crmStageState.ok ||
    input.crmMetaState.ok ||
    input.crmNoteState.ok ||
    input.openState.ok ||
    input.stageState.ok ||
    input.assignState.ok ||
    input.takeOverState.ok ||
    input.renameState.ok ||
    input.followState.ok ||
    input.readState.ok
  );
}
