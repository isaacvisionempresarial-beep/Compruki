"use client";

import type { InboxThreadHeaderToolbarProps } from "@/components/panel/inbox-thread-header-toolbar-props";
import { confirmInboxAssignChange } from "@/components/panel/inbox-thread-header-toolbar-assign-confirm";
import { InboxThreadHeaderToolbarAssignTake } from "@/components/panel/inbox-thread-header-toolbar-assign-take";
import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";

type Props = Pick<
  InboxThreadHeaderToolbarProps,
  "active" | "assignAction" | "assigning" | "assigneeName" | "activeFollowup" | "assignees" | "actorUserId"
>;

export function InboxThreadHeaderToolbarAssignSelect({
  active,
  assignAction,
  assigning,
  assigneeName,
  activeFollowup,
  assignees,
  actorUserId,
}: Props) {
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
        <select
          name="assignedTo"
          defaultValue={active.assignedTo}
          key={`${active.id}-a-${active.assignedTo}`}
          aria-label="Responsable del chat"
          title="Responsable del chat (CRM: libres o del dueño anterior)"
          disabled={assigning}
          className={cx(ctrl, "max-w-[9.5rem]")}
          onChange={(event) => event.currentTarget.form?.requestSubmit()}
        >
          <option value="">Sin asignar</option>
          {assignees.map((person) => (
            <option key={person.userId} value={person.userId}>
              {person.name || person.email}
              {person.userId === actorUserId ? " (tú)" : ""}
            </option>
          ))}
        </select>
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
