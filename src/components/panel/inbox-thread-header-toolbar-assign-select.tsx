"use client";

import { InboxThreadHeaderToolbarAssignSelectForm } from "@/components/panel/inbox-thread-header-toolbar-assign-select-form";
import { InboxThreadHeaderToolbarAssignTake } from "@/components/panel/inbox-thread-header-toolbar-assign-take";
import type { InboxThreadHeaderToolbarAssignSelectProps } from "@/components/panel/inbox-thread-header-toolbar-assign-select-props";

export function InboxThreadHeaderToolbarAssignSelect({
  active,
  assignAction,
  assigning,
  assigneeName,
  activeFollowup,
  assignees,
  actorUserId,
}: InboxThreadHeaderToolbarAssignSelectProps) {
  return (
    <>
      <InboxThreadHeaderToolbarAssignSelectForm
        active={active}
        assignAction={assignAction}
        assigning={assigning}
        assigneeName={assigneeName}
        activeFollowup={activeFollowup}
        assignees={assignees}
        actorUserId={actorUserId}
      />
      <InboxThreadHeaderToolbarAssignTake
        active={active}
        assignAction={assignAction}
        assigning={assigning}
        assigneeName={assigneeName}
        activeFollowup={activeFollowup}
        actorUserId={actorUserId}
      />
    </>
  );
}