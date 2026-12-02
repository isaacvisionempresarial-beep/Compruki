"use client";

import { inboxFeedback } from "@/components/panel/inbox-feedback";
import { useInboxHotkeys } from "@/components/panel/use-inbox-hotkeys";
import type { UseInboxScreenActiveThreadFeedbackHotkeysInput } from "@/components/panel/use-inbox-screen-active-thread-feedback-hotkeys-types";

export type { UseInboxScreenActiveThreadFeedbackHotkeysInput } from "@/components/panel/use-inbox-screen-active-thread-feedback-hotkeys-types";

export function useInboxScreenActiveThreadFeedbackHotkeys(input: UseInboxScreenActiveThreadFeedbackHotkeysInput) {
  const { feedbackError, feedbackOk, feedbackOkIsWarn } = inboxFeedback(input);
  useInboxHotkeys(input);
  return { feedbackError, feedbackOk, feedbackOkIsWarn }; }
