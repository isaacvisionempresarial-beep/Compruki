"use client";

import type { MutableRefObject } from "react";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxAssignee } from "@/server/whatsapp-inbox-actions";
import { InboxCrmStripActive } from "@/components/panel/inbox-crm-strip-active";
import { InboxCrmStripEmpty } from "@/components/panel/inbox-crm-strip-empty";

type ActionFn = (payload: FormData) => void;

export function InboxCrmStrip({
  active,
  contextReady,
  activeFollowup,
  openFollowups,
  cycleCrmFollowup,
  crmById,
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
  snoozeActiveCrm,
  markActiveCrmHigh,
  assignees,
  actorUserId,
  assigneeName,
  shownOrders,
  extraOrders,
  phoneKey,
  following,
  createCrmHoy,
  createCrmTomorrow,
}: {
  active: InboxConversation | null;
  contextReady: boolean;
  activeFollowup: PhoneFollowupChip | null;
  openFollowups: PhoneFollowupChip[];
  cycleCrmFollowup: () => void;
  crmById: Record<string, PhoneFollowupChip>;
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
  snoozeActiveCrm: (due: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
  markActiveCrmHigh: () => void;
  assignees: InboxAssignee[];
  actorUserId: string;
  assigneeName: (userId: string) => string;
  shownOrders: PhoneOrderChip[];
  extraOrders: number;
  phoneKey: string;
  following: boolean;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
}) {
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