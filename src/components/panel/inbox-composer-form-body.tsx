"use client";

import { InboxComposerFormBodyCompose } from "@/components/panel/inbox-composer-form-body-compose";
import { InboxComposerFormBodyFeedback } from "@/components/panel/inbox-composer-form-body-feedback";
import { InboxComposerFormBodyTemplates } from "@/components/panel/inbox-composer-form-body-templates";
import type { InboxComposerFormProps } from "@/components/panel/inbox-composer-form-types";

export function InboxComposerFormBody(props: InboxComposerFormProps) {
  return (
    <>
      <InboxComposerFormBodyCompose {...props} />
      <InboxComposerFormBodyFeedback {...props} />
      <InboxComposerFormBodyTemplates {...props} />
    </>
  );
}