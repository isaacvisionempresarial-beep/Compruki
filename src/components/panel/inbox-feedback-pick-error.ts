import type { InboxFeedbackStates } from "@/components/panel/inbox-feedback-pick-states";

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
