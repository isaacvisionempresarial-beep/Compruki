"use client";

import { changeSubmitHandler } from "@/components/panel/inbox-thread-header-toolbar-assign-select-submit";
import { InboxThreadHeaderToolbarAssignOptions } from "@/components/panel/inbox-thread-header-toolbar-assign-options";
import type { InboxThreadHeaderToolbarAssignSelectProps } from "@/components/panel/inbox-thread-header-toolbar-assign-select-props";

export function InboxThreadHeaderToolbarAssignSelectForm({
  active,
  assignAction,
  assigning,
  assigneeName,
  activeFollowup,
  assignees,
  actorUserId,
}: Pick<
  InboxThreadHeaderToolbarAssignSelectProps,
  "active" | "assignAction" | "assigning" | "assigneeName" | "activeFollowup" | "assignees" | "actorUserId"
>) {
  return (
    <form
      action={assignAction}
      className="flex shrink-0 items-center gap-1"
      onSubmit={changeSubmitHandler({ assigneeName, activeFollowup }, active.assignedTo)}
    >
      <input type="hidden" name="conversationId" value={active.id} />
      <InboxThreadHeaderToolbarAssignOptions
        active={active}
        assigning={assigning}
        assignees={assignees}
        actorUserId={actorUserId}
      />
    </form>
  );
}
