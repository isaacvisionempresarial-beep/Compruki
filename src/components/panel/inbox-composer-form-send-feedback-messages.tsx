"use client";

import { InboxComposerSendSuccess } from "@/components/panel/inbox-composer-send-success";
import type { InboxComposerFormSendFeedbackProps } from "@/components/panel/inbox-composer-form-send-feedback-props";

export function InboxComposerFormSendFeedbackMessages({
  sendError,
  sendOk,
  ...successProps
}: InboxComposerFormSendFeedbackProps) {
  return (
    <>
      {sendError ? (
        <p className="text-[11px] leading-4 text-danger">{sendError}</p>
      ) : null}
      {sendOk ? <InboxComposerSendSuccess okMessage={sendOk} {...successProps} /> : null}
    </>
  );
}