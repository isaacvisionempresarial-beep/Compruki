"use client";

import { InboxComposerFormComposeBody } from "@/components/panel/inbox-composer-form-compose-body";
import type { InboxComposerFormComposeProps } from "@/components/panel/inbox-composer-form-compose-props";

export function InboxComposerFormCompose(props: InboxComposerFormComposeProps) {
  return <InboxComposerFormComposeBody {...props} />;
}