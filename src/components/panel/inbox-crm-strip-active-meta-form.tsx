"use client";

import type { MutableRefObject } from "react";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { InboxCrmStripActiveMetaFormDue } from "@/components/panel/inbox-crm-strip-active-meta-form-due";
import { InboxCrmStripActiveMetaFormTriage } from "@/components/panel/inbox-crm-strip-active-meta-form-triage";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxAssignee } from "@/server/whatsapp-inbox-actions";

type ActionFn = (payload: FormData) => void;

export function InboxCrmStripActiveMetaForm({
  active,
  activeFollowup,
  crmTriageAdvanceIntentRef,
  crmMetaAction,
  savingCrmMeta,
  assignees,
}: {
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  crmMetaAction: ActionFn;
  savingCrmMeta: boolean;
  assignees: InboxAssignee[];
}) {
  return (
    <form
      action={crmMetaAction}
      className="flex min-w-0 flex-wrap items-center gap-1"
      onSubmit={() => {
        crmTriageAdvanceIntentRef.current = false;
      }}
    >
      <input type="hidden" name="conversationId" value={active?.id || ""} />
      <input type="hidden" name="followupId" value={activeFollowup.id} />
      <InboxCrmStripActiveMetaFormTriage
        activeFollowupId={activeFollowup.id}
        assignedTo={activeFollowup.assignedTo}
        priority={activeFollowup.priority}
        assignees={assignees}
        savingCrmMeta={savingCrmMeta}
      />
      <InboxCrmStripActiveMetaFormDue activeFollowup={activeFollowup} savingCrmMeta={savingCrmMeta} />
    </form>
  );
}