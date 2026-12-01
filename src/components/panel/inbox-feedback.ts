import {
  pickInboxFeedbackError,
  pickInboxFeedbackOk,
  type InboxFeedbackStates,
} from "@/components/panel/inbox-feedback-pick";

/** Consolida errores/OK de las acciones del Inbox para avisos de chrome. */
export function inboxFeedback(input: InboxFeedbackStates) {
  const feedbackError = pickInboxFeedbackError(input);
  const feedbackOk = pickInboxFeedbackOk(input);
  const feedbackOkIsWarn = Boolean(feedbackOk && /no se pudo/i.test(feedbackOk));
  return { feedbackError, feedbackOk, feedbackOkIsWarn };
}
