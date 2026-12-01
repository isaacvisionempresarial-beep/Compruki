"use client";

import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import { InboxCrmStripActiveMetaFormTriageAssign } from "@/components/panel/inbox-crm-strip-active-meta-form-triage-assign";
import type { InboxCrmStripActiveMetaFormTriageProps } from "@/components/panel/inbox-crm-strip-active-meta-form-triage-props";

export function InboxCrmStripActiveMetaFormTriage({
  activeFollowupId,
  assignedTo,
  priority,
  assignees,
  savingCrmMeta,
}: InboxCrmStripActiveMetaFormTriageProps) {
  return (
    <>
      <InboxCrmStripActiveMetaFormTriageAssign
        activeFollowupId={activeFollowupId}
        assignedTo={assignedTo}
        assignees={assignees}
        savingCrmMeta={savingCrmMeta}
      />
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