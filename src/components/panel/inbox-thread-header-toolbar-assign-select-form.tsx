"use client";

import { confirmInboxAssignChange } from "@/components/panel/inbox-thread-header-toolbar-assign-confirm";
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
      onSubmit={(event) => {
        const next = String(new FormData(event.currentTarget).get("assignedTo") || "");
        if (!active.assignedTo || active.assignedTo === next) return;
        if (
          !confirmInboxAssignChange({
            mode: "change",
            previousAssigneeId: active.assignedTo,
            assigneeName,
            activeFollowup,
          })
        ) {
          event.preventDefault();
        }
      }}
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