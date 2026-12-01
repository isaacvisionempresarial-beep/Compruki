"use client";

import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxAssignee } from "@/server/whatsapp-inbox-actions";

export function InboxCrmStripActiveMetaFormTriageAssign({
  activeFollowupId,
  assignedTo,
  assignees,
  savingCrmMeta,
}: {
  activeFollowupId: string;
  assignedTo: string;
  assignees: InboxAssignee[];
  savingCrmMeta: boolean;
}) {
  return (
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
  );
}