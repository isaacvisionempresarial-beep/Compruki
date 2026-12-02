"use client";

import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import { inboxCrmStripActiveMetaFormDuePresetTitle } from "@/components/panel/inbox-crm-strip-active-meta-form-due-preset-title";
import { InboxCrmStripActiveMetaFormDuePresetOptions } from "@/components/panel/inbox-crm-strip-active-meta-form-due-preset-options";

export function InboxCrmStripActiveMetaFormDuePreset({ activeFollowup, savingCrmMeta }: { activeFollowup: PhoneFollowupChip; savingCrmMeta: boolean }) {
  return (
    <select name="duePreset" defaultValue="" aria-label="Vencimiento" disabled={savingCrmMeta} key={`${activeFollowup.id}-preset-${activeFollowup.dueAt || "none"}`}
      title={inboxCrmStripActiveMetaFormDuePresetTitle(activeFollowup)} className={cx(ctrl, "w-[6.5rem]", activeFollowup.overdue ? "border-danger text-danger" : "")} onChange={(event) => { if (event.currentTarget.value) event.currentTarget.form?.requestSubmit(); }}>
      <InboxCrmStripActiveMetaFormDuePresetOptions activeFollowup={activeFollowup} />
    </select>
  );
}
