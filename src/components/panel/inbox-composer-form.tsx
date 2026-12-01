"use client";

import { InboxComposerFormBody } from "@/components/panel/inbox-composer-form-body";
import type { InboxComposerFormProps } from "@/components/panel/inbox-composer-form-types";

export function InboxComposerForm(props: InboxComposerFormProps) {
  return (
    <form action={props.sendAction} className="flex flex-col gap-1.5">
      <input type="hidden" name="conversationId" value={props.active.id} />
      <InboxComposerFormBody {...props} />
    </form>
  );
}
