"use client";

import { confirmInboxAssignChange } from "@/components/panel/inbox-thread-header-toolbar-assign-confirm";
import { InboxThreadHeaderToolbarAssignOptions } from "@/components/panel/inbox-thread-header-toolbar-assign-options";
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