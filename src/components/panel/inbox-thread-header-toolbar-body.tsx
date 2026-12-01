"use client";

import { InboxThreadHeaderToolbarAssign } from "@/components/panel/inbox-thread-header-toolbar-assign";
import { InboxThreadHeaderToolbarIdentity } from "@/components/panel/inbox-thread-header-toolbar-identity";
import { InboxThreadHeaderToolbarLinks } from "@/components/panel/inbox-thread-header-toolbar-links";
import { InboxThreadHeaderToolbarPipeline } from "@/components/panel/inbox-thread-header-toolbar-pipeline";
import type { InboxThreadHeaderToolbarProps } from "@/components/panel/inbox-thread-header-toolbar-props";

export function InboxThreadHeaderToolbarBody(p: InboxThreadHeaderToolbarProps) {
  return (
    <div className="flex min-w-0 flex-nowrap items-center gap-1 overflow-x-auto">
      <InboxThreadHeaderToolbarIdentity
        active={p.active}
        setMobilePane={p.setMobilePane}
        renameAction={p.renameAction}
        renaming={p.renaming}
        copyActivePhone={p.copyActivePhone}
        phoneCopied={p.phoneCopied}
      />
      <InboxThreadHeaderToolbarAssign
        active={p.active}
        assignAction={p.assignAction}
        assigning={p.assigning}
        assigneeName={p.assigneeName}
        activeFollowup={p.activeFollowup}
        assignees={p.assignees}
        actorUserId={p.actorUserId}
        takeOverAction={p.takeOverAction}
        takingOver={p.takingOver}
        filter={p.filter}
      />
      <InboxThreadHeaderToolbarPipeline
        active={p.active}
        stageAction={p.stageAction}
        staging={p.staging}
        activeFollowup={p.activeFollowup}
        crmById={p.crmById}
        assigning={p.assigning}
        renaming={p.renaming}
      />
      <InboxThreadHeaderToolbarLinks active={p.active} phoneKey={p.phoneKey} />
    </div>
  );
}
