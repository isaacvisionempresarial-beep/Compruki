"use client";

import { InboxThreadActiveComposer } from "@/components/panel/inbox-thread-active-composer";
import { InboxThreadActiveCrm } from "@/components/panel/inbox-thread-active-crm";
import { InboxThreadActiveHeader } from "@/components/panel/inbox-thread-active-header";
import { InboxThreadActiveMessages } from "@/components/panel/inbox-thread-active-messages";
import type { InboxThreadActiveProps } from "@/components/panel/inbox-thread-props";

export function InboxThreadActive(props: InboxThreadActiveProps) {
  return (
    <>
      <InboxThreadActiveHeader {...props} />
      <InboxThreadActiveCrm {...props} />
      <InboxThreadActiveMessages {...props} />
      <InboxThreadActiveComposer {...props} />
    </>
  );
}