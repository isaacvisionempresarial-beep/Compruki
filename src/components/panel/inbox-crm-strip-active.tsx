"use client";

import type { MutableRefObject } from "react";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxAssignee } from "@/server/whatsapp-inbox-actions";
import { InboxCrmStripActiveMeta } from "@/components/panel/inbox-crm-strip-active-meta";
import { InboxCrmStripActiveToolbar } from "@/components/panel/inbox-crm-strip-active-toolbar";

type ActionFn = (payload: FormData) => void;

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
}: {
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip;
  openFollowups: PhoneFollowupChip[];
  cycleCrmFollowup: () => void;
  crmStageAction: ActionFn;
  movingCrmStage: boolean;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  crmNoteAction: ActionFn;
  savingCrmNote: boolean;
  resolveFollowAction: ActionFn;
  resolvingFollow: boolean;
  crmMetaAction: ActionFn;
  savingCrmMeta: boolean;
  advanceActiveCrmStage: (stage?: FollowupStageId | null) => void;
  assignees: InboxAssignee[];
  shownOrders: PhoneOrderChip[];
  extraOrders: number;
  phoneKey: string;
}) {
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