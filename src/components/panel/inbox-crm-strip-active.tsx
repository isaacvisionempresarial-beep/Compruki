"use client";

import { InboxCrmStripActiveMeta } from "@/components/panel/inbox-crm-strip-active-meta";
import type { InboxCrmStripActiveProps } from "@/components/panel/inbox-crm-strip-active-props";
import { InboxCrmStripActiveToolbar } from "@/components/panel/inbox-crm-strip-active-toolbar";

export function InboxCrmStripActive(props: InboxCrmStripActiveProps) {
  return (
    <div className="space-y-1.5 rounded-[8px] border border-line bg-subtle/40 px-2 py-1.5">
      <InboxCrmStripActiveToolbar
        active={props.active}
        activeFollowup={props.activeFollowup}
        openFollowups={props.openFollowups}
        crmStageAction={props.crmStageAction}
        movingCrmStage={props.movingCrmStage}
        crmTriageAdvanceIntentRef={props.crmTriageAdvanceIntentRef}
        crmNoteAction={props.crmNoteAction}
        savingCrmNote={props.savingCrmNote}
        resolveFollowAction={props.resolveFollowAction}
        resolvingFollow={props.resolvingFollow}
        advanceActiveCrmStage={props.advanceActiveCrmStage}
      />
      <InboxCrmStripActiveMeta
        active={props.active}
        activeFollowup={props.activeFollowup}
        openFollowups={props.openFollowups}
        cycleCrmFollowup={props.cycleCrmFollowup}
        crmTriageAdvanceIntentRef={props.crmTriageAdvanceIntentRef}
        crmMetaAction={props.crmMetaAction}
        savingCrmMeta={props.savingCrmMeta}
        assignees={props.assignees}
        shownOrders={props.shownOrders}
        extraOrders={props.extraOrders}
        phoneKey={props.phoneKey}
      />
    </div>
  );
}