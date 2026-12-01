"use client";

import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";

export function InboxCrmStripActiveMetaFormDueDate({
  activeFollowup,
  savingCrmMeta,
}: {
  activeFollowup: PhoneFollowupChip;
  savingCrmMeta: boolean;
}) {
  return (
    <input
      type="date"
      name="dueAt"
      defaultValue={activeFollowup.dueAt || ""}
      key={`${activeFollowup.id}-due-${activeFollowup.dueAt || "none"}`}
      aria-label="Fecha exacta"
      title="Fecha exacta de vencimiento"
      disabled={savingCrmMeta}
      className={cx(
        ctrl,
        "w-[7.5rem]",
        activeFollowup.overdue ? "border-danger text-danger" : "",
      )}
      onChange={(event) => event.currentTarget.form?.requestSubmit()}
    />
  );
}
