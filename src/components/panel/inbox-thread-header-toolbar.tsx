"use client";

import { InboxThreadHeaderToolbarAssign } from "@/components/panel/inbox-thread-header-toolbar-assign";
import { InboxThreadHeaderToolbarIdentity } from "@/components/panel/inbox-thread-header-toolbar-identity";
import { InboxThreadHeaderToolbarLinks } from "@/components/panel/inbox-thread-header-toolbar-links";
import { InboxThreadHeaderToolbarPipeline } from "@/components/panel/inbox-thread-header-toolbar-pipeline";
import type { InboxThreadHeaderToolbarProps } from "@/components/panel/inbox-thread-header-toolbar-props";

export function InboxThreadHeaderToolbar(props: InboxThreadHeaderToolbarProps) {
  const {
    active,
    setMobilePane,
    renameAction,
    renaming,
    copyActivePhone,
    phoneCopied,
    assignAction,
    assigning,
    assigneeName,
    activeFollowup,
    assignees,
    actorUserId,
    takeOverAction,
    takingOver,
    filter,
    stageAction,
    staging,
    crmById,
    phoneKey,
  } = props;

  return (
    <div className="flex min-w-0 flex-nowrap items-center gap-1 overflow-x-auto">
      <InboxThreadHeaderToolbarIdentity
        active={active}
        setMobilePane={setMobilePane}
        renameAction={renameAction}
        renaming={renaming}
        copyActivePhone={copyActivePhone}
        phoneCopied={phoneCopied}
      />
      <InboxThreadHeaderToolbarAssign
        active={active}
        assignAction={assignAction}
        assigning={assigning}
        assigneeName={assigneeName}
        activeFollowup={activeFollowup}
        assignees={assignees}
        actorUserId={actorUserId}
        takeOverAction={takeOverAction}
        takingOver={takingOver}
        filter={filter}
      />
      <InboxThreadHeaderToolbarPipeline
        active={active}
        stageAction={stageAction}
        staging={staging}
        activeFollowup={activeFollowup}
        crmById={crmById}
        assigning={assigning}
        renaming={renaming}
      />
      <InboxThreadHeaderToolbarLinks active={active} phoneKey={phoneKey} />
    </div>
  );
}