"use client";

import { InboxCrmStripActiveToolbarBadge } from "@/components/panel/inbox-crm-strip-active-toolbar-badge";
import { InboxCrmStripActiveToolbarNote } from "@/components/panel/inbox-crm-strip-active-toolbar-note";
import { InboxCrmStripActiveToolbarResolve } from "@/components/panel/inbox-crm-strip-active-toolbar-resolve";
import { InboxCrmStripActiveToolbarStage } from "@/components/panel/inbox-crm-strip-active-toolbar-stage";
import type { InboxCrmStripActiveToolbarProps } from "@/components/panel/inbox-crm-strip-active-toolbar-props";

export function InboxCrmStripActiveToolbar(props: InboxCrmStripActiveToolbarProps) {
  const { activeFollowup, openFollowups } = props;
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-1.5">
      <InboxCrmStripActiveToolbarBadge activeFollowup={activeFollowup} openFollowups={openFollowups} />
      <InboxCrmStripActiveToolbarStage {...props} />
      <InboxCrmStripActiveToolbarNote {...props} />
      <InboxCrmStripActiveToolbarResolve {...props} />
    </div>
  );
}
