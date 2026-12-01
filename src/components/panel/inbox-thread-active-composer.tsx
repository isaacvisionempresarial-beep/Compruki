"use client";

import { InboxComposer } from "@/components/panel/inbox-composer";
import type { InboxThreadActiveComposerProps } from "@/components/panel/inbox-thread-active-composer-props";

export function InboxThreadActiveComposer(props: InboxThreadActiveComposerProps) {
  return <InboxComposer {...props} />;
}