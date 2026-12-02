"use client";

import { InboxThreadHeaderToolbarBodyTail } from "@/components/panel/inbox-thread-header-toolbar-body-tail";
import { InboxThreadHeaderToolbarIdentity } from "@/components/panel/inbox-thread-header-toolbar-identity";
import type { InboxThreadHeaderToolbarProps } from "@/components/panel/inbox-thread-header-toolbar-props";

export function InboxThreadHeaderToolbarBody(p: InboxThreadHeaderToolbarProps) {
  return (
    <div className="flex min-w-0 flex-nowrap items-center gap-1 overflow-x-auto">
      <InboxThreadHeaderToolbarIdentity active={p.active} setMobilePane={p.setMobilePane} renameAction={p.renameAction} renaming={p.renaming} copyActivePhone={p.copyActivePhone} phoneCopied={p.phoneCopied} />
      <InboxThreadHeaderToolbarBodyTail {...p} />
    </div>
  );
}
