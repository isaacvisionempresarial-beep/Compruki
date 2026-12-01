"use client";

import { InboxCrmStripActiveMeta } from "@/components/panel/inbox-crm-strip-active-meta";
import type { InboxCrmStripActiveProps } from "@/components/panel/inbox-crm-strip-active-props";
import { InboxCrmStripActiveToolbar } from "@/components/panel/inbox-crm-strip-active-toolbar";

export function InboxCrmStripActive({
  active,
  activeFollowup,
  openFollowups,
  cycleCrmFollowup,
  crmStageAction,
  movingCrmStage,
  crmTriageAdvanceIntentRef,
  crmNoteAction,
  savingCrmNote,
  resolveFollowAction,
  resolvingFollow,
  crmMetaAction,
  savingCrmMeta,
  advanceActiveCrmStage,
  assignees,
  shownOrders,
  extraOrders,
  phoneKey,
}: InboxCrmStripActiveProps) {
  return (
    <div className="space-y-1.5 rounded-[8px] border border-line bg-subtle/40 px-2 py-1.5">
      <InboxCrmStripActiveToolbar
        active={active}
        activeFollowup={activeFollowup}
        openFollowups={openFollowups}
        crmStageAction={crmStageAction}
        movingCrmStage={movingCrmStage}
        crmTriageAdvanceIntentRef={crmTriageAdvanceIntentRef}
        crmNoteAction={crmNoteAction}
        savingCrmNote={savingCrmNote}
        resolveFollowAction={resolveFollowAction}
        resolvingFollow={resolvingFollow}
        advanceActiveCrmStage={advanceActiveCrmStage}
      />
      <InboxCrmStripActiveMeta
        active={active}
        activeFollowup={activeFollowup}
        openFollowups={openFollowups}
        cycleCrmFollowup={cycleCrmFollowup}
        crmTriageAdvanceIntentRef={crmTriageAdvanceIntentRef}
        crmMetaAction={crmMetaAction}
        savingCrmMeta={savingCrmMeta}
        assignees={assignees}
        shownOrders={shownOrders}
        extraOrders={extraOrders}
        phoneKey={phoneKey}
      />
    </div>
  );
}
