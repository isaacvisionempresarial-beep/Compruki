"use client";

import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxAssignee } from "@/server/whatsapp-inbox-actions";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function InboxThreadHeaderToolbarAssignOptions({
  active,
  assigning,
  assignees,
  actorUserId,
}: {
  active: InboxConversation;
  assigning: boolean;
  assignees: InboxAssignee[];
  actorUserId: string;
}) {
  return (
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
  );
}
