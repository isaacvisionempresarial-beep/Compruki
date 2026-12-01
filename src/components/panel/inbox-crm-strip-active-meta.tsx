"use client";

import type { MutableRefObject } from "react";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import { inboxBtn as btn } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxAssignee } from "@/server/whatsapp-inbox-actions";
import { InboxCrmStripOrderLinks } from "@/components/panel/inbox-crm-strip-order-links";
import { InboxCrmStripActiveMetaForm } from "@/components/panel/inbox-crm-strip-active-meta-form";

type ActionFn = (payload: FormData) => void;

export function InboxCrmStripActiveMeta({
  active,
  activeFollowup,
  openFollowups,
  cycleCrmFollowup,
  crmTriageAdvanceIntentRef,
  crmMetaAction,
  savingCrmMeta,
  assignees,
  shownOrders,
  extraOrders,
  phoneKey,
}: {
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip;
  openFollowups: PhoneFollowupChip[];
  cycleCrmFollowup: () => void;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  crmMetaAction: ActionFn;
  savingCrmMeta: boolean;
  assignees: InboxAssignee[];
  shownOrders: PhoneOrderChip[];
  extraOrders: number;
  phoneKey: string;
}) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-1.5 text-muted">
      <InboxCrmStripActiveMetaForm
        active={active}
        activeFollowup={activeFollowup}
        crmTriageAdvanceIntentRef={crmTriageAdvanceIntentRef}
        crmMetaAction={crmMetaAction}
        savingCrmMeta={savingCrmMeta}
        assignees={assignees}
      />
      {openFollowups.length > 1 ? (
        <button
          type="button"
          className={btn}
          title="Siguiente seguimiento de este celular"
          onClick={cycleCrmFollowup}
        >
          Siguiente
        </button>
      ) : null}
      <InboxCrmStripOrderLinks
        shownOrders={shownOrders}
        extraOrders={extraOrders}
        phoneKey={phoneKey}
        trailing
      />
    </div>
  );
}