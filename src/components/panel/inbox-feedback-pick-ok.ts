import type { InboxFeedbackStates } from "@/components/panel/inbox-feedback-pick-states";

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
