"use client";

import type { InboxThreadHeaderToolbarProps } from "@/components/panel/inbox-thread-header-toolbar-props";
import { confirmInboxAssignChange } from "@/components/panel/inbox-thread-header-toolbar-assign-confirm";
import { inboxBtnDark as btnDark } from "@/lib/inbox-shared";

type Props = Pick<
  InboxThreadHeaderToolbarProps,
  "active" | "assignAction" | "assigning" | "assigneeName" | "activeFollowup" | "actorUserId"
>;

export function InboxThreadHeaderToolbarAssignTake({
  active,
  assignAction,
  assigning,
  assigneeName,
  activeFollowup,
  actorUserId,
}: Props) {
  if (active.assignedTo === actorUserId) return null;
  return (
    <form
      action={assignAction}
      className="shrink-0"
      onSubmit={(event) => {
        if (
          !confirmInboxAssignChange({
            mode: "take",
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
      <input type="hidden" name="assignedTo" value={actorUserId} />
      <button
        type="submit"
        disabled={assigning}
        className={btnDark}
        title="Asignarme este chat; CRM solo libres o del dueño anterior"
      >
        Mío
      </button>
    </form>
  );
}
