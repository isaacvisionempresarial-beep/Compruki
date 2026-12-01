"use client";

import { InboxComposerDraftBody } from "@/components/panel/inbox-composer-draft-body";
import type { InboxComposerDraftProps } from "@/components/panel/inbox-composer-draft-props";

export function InboxComposerDraft(props: InboxComposerDraftProps) {
  return <InboxComposerDraftBody {...props} />;
}