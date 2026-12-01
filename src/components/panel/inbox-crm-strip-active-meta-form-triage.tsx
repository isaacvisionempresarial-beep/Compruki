"use client";

import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxAssignee } from "@/server/whatsapp-inbox-actions";

export function InboxCrmStripActiveMetaFormTriage({
  activeFollowupId,
  assignedTo,
  priority,
  assignees,
  savingCrmMeta,
}: {
  activeFollowupId: string;
  assignedTo: string;
  priority: string;
  assignees: InboxAssignee[];
  savingCrmMeta: boolean;
}) {
  return (
    <>
      <select
        name="assignedTo"
        defaultValue={assignedTo}
        key={`${activeFollowupId}-asg-${assignedTo || "none"}`}
        aria-label="Responsable CRM"
        title="Responsable del seguimiento"
        disabled={savingCrmMeta}
        className={cx(ctrl, "max-w-[7.5rem]")}
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
      >
        <option value="">Libre</option>
        {assignees.map((person) => (
          <option key={person.userId} value={person.userId}>
            {person.name || person.email}
          </option>
        ))}
      </select>
      <select
        name="priority"
        defaultValue={priority}
        key={`${activeFollowupId}-pri-${priority}`}
        aria-label="Prioridad CRM"
        title="Prioridad (P = alta)"
        disabled={savingCrmMeta}
        className={cx(ctrl, "w-[4.8rem]")}
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
      >
        <option value="low">Baja</option>
        <option value="normal">Normal</option>
        <option value="high">Alta</option>
      </select>
    </>
  );
}