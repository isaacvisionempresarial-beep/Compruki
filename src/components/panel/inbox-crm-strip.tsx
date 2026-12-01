"use client";

import { InboxCrmStripActive } from "@/components/panel/inbox-crm-strip-active";
import { InboxCrmStripEmpty } from "@/components/panel/inbox-crm-strip-empty";
import type { InboxCrmStripProps } from "@/components/panel/inbox-crm-strip-types";

export type { InboxCrmStripProps } from "@/components/panel/inbox-crm-strip-types";

export function InboxCrmStrip({
  active,
  contextReady,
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
  following,
  createCrmHoy,
  createCrmTomorrow,
}: InboxCrmStripProps) {
  return (
    <div className="shrink-0 border-b border-line px-2 py-1.5 text-[11px] leading-4">
      {!contextReady ? (
        <p className="text-muted">…</p>
      ) : activeFollowup ? (
        <InboxCrmStripActive
          active={active}
          activeFollowup={activeFollowup}
          openFollowups={openFollowups}
          cycleCrmFollowup={cycleCrmFollowup}
          crmStageAction={crmStageAction}
          movingCrmStage={movingCrmStage}
          crmTriageAdvanceIntentRef={crmTriageAdvanceIntentRef}
          crmNoteAction={crmNoteAction}
          savingCrmNote={savingCrmNote}
          resolveFollowAction={resolveFollowAction}
          resolvingFollow={resolvingFollow}
          crmMetaAction={crmMetaAction}
          savingCrmMeta={savingCrmMeta}
          advanceActiveCrmStage={advanceActiveCrmStage}
          assignees={assignees}
          shownOrders={shownOrders}
          extraOrders={extraOrders}
          phoneKey={phoneKey}
        />
      ) : (
        <InboxCrmStripEmpty
          shownOrders={shownOrders}
          extraOrders={extraOrders}
          phoneKey={phoneKey}
          following={following}
          createCrmHoy={createCrmHoy}
          createCrmTomorrow={createCrmTomorrow}
        />
      )}
    </div>
  );
}
