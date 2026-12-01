"use client";

import { inboxBtn as btn } from "@/lib/inbox-shared";
import { InboxCrmStripOrderLinks } from "@/components/panel/inbox-crm-strip-order-links";
import { InboxCrmStripActiveMetaForm } from "@/components/panel/inbox-crm-strip-active-meta-form";
import type { InboxCrmStripActiveMetaProps } from "@/components/panel/inbox-crm-strip-active-meta-props";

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
}: InboxCrmStripActiveMetaProps) {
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
