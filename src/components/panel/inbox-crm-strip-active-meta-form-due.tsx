"use client";

import { InboxCrmStripActiveMetaFormDueDate } from "@/components/panel/inbox-crm-strip-active-meta-form-due-date";
import { InboxCrmStripActiveMetaFormDuePreset } from "@/components/panel/inbox-crm-strip-active-meta-form-due-preset";
import type { InboxCrmStripActiveMetaFormDueProps } from "@/components/panel/inbox-crm-strip-active-meta-form-due-props";

export function InboxCrmStripActiveMetaFormDue({
  activeFollowup,
  savingCrmMeta,
}: InboxCrmStripActiveMetaFormDueProps) {
  return (
    <>
      <InboxCrmStripActiveMetaFormDuePreset activeFollowup={activeFollowup} savingCrmMeta={savingCrmMeta} />
      <InboxCrmStripActiveMetaFormDueDate activeFollowup={activeFollowup} savingCrmMeta={savingCrmMeta} />
    </>
  );
}