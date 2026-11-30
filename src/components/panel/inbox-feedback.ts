import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

/** Consolida errores/OK de las acciones del Inbox para avisos de chrome. */
export function inboxFeedback({
  bootError,
  sendState,
  draftState,
  resolveFollowState,
  crmStageState,
  crmMetaState,
  crmNoteState,
  openState,
  stageState,
  assignState,
  takeOverState,
  renameState,
  followState,
  readState,
  selectState,
}: {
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
}) {
  const feedbackError =
    sendState.error ||
    draftState.error ||
    resolveFollowState.error ||
    crmStageState.error ||
    crmMetaState.error ||
    crmNoteState.error ||
    bootError ||
    openState.error ||
    stageState.error ||
    assignState.error ||
    takeOverState.error ||
    renameState.error ||
    followState.error ||
    readState.error ||
    selectState.error;
  const feedbackOk =
    sendState.ok ||
    draftState.ok ||
    resolveFollowState.ok ||
    crmStageState.ok ||
    crmMetaState.ok ||
    crmNoteState.ok ||
    openState.ok ||
    stageState.ok ||
    assignState.ok ||
    takeOverState.ok ||
    renameState.ok ||
    followState.ok ||
    readState.ok;
  const feedbackOkIsWarn = Boolean(feedbackOk && /no se pudo/i.test(feedbackOk));
  return { feedbackError, feedbackOk, feedbackOkIsWarn };
}
