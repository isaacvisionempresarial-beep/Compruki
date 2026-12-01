"use client";

import { InboxThreadHeaderToolbarAssignSelect } from "@/components/panel/inbox-thread-header-toolbar-assign-select";
import { inboxBtnDark as btnDark } from "@/lib/inbox-shared";
import type { InboxThreadHeaderToolbarAssignProps } from "@/components/panel/inbox-thread-header-toolbar-assign-props";

export function InboxThreadHeaderToolbarAssign({
  active,
  assignAction,
  assigning,
  assigneeName,
  activeFollowup,
  assignees,
  actorUserId,
  takeOverAction,
  takingOver,
  filter,
}: InboxThreadHeaderToolbarAssignProps) {
  return (
    <>
      <InboxThreadHeaderToolbarAssignSelect
        active={active}
        assignAction={assignAction}
        assigning={assigning}
        assigneeName={assigneeName}
        activeFollowup={activeFollowup}
        assignees={assignees}
        actorUserId={actorUserId}
      />
      {active.botQueue ? (
        <form action={takeOverAction} className="shrink-0">
          <input type="hidden" name="conversationId" value={active.id} />
          <input type="hidden" name="filter" value={filter} />
          <button
            type="submit"
            disabled={takingOver}
            className={btnDark}
            title="Pausa el bot sin enviar mensaje y te asigna el chat"
          >
            {takingOver ? "…" : "Tomar bot"}
          </button>
        </form>
      ) : null}
    </>
  );
}