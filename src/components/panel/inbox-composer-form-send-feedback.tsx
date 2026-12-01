"use client";

import { InboxComposerFormSendFeedbackMessages } from "@/components/panel/inbox-composer-form-send-feedback-messages";
import type { InboxComposerFormSendFeedbackProps } from "@/components/panel/inbox-composer-form-send-feedback-props";

export function InboxComposerFormSendFeedback(props: InboxComposerFormSendFeedbackProps) {
  return <InboxComposerFormSendFeedbackMessages {...props} />;
}