"use client";

import { InboxCrmStripActiveToolbarNote } from "@/components/panel/inbox-crm-strip-active-toolbar-note";
import { InboxCrmStripActiveToolbarResolve } from "@/components/panel/inbox-crm-strip-active-toolbar-resolve";
import { InboxCrmStripActiveToolbarStage } from "@/components/panel/inbox-crm-strip-active-toolbar-stage";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { MutableRefObject } from "react";
import type { InboxConversation } from "@/server/whatsapp-inbox";

type ActionFn = (payload: FormData) => void;

export function InboxCrmStripActiveToolbar({
  active,
  activeFollowup,
  openFollowups,
  crmStageAction,
  movingCrmStage,
  crmTriageAdvanceIntentRef,
  crmNoteAction,
  savingCrmNote,
  resolveFollowAction,
  resolvingFollow,
  advanceActiveCrmStage,
}: {
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip;
  openFollowups: PhoneFollowupChip[];
  crmStageAction: ActionFn;
  movingCrmStage: boolean;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  crmNoteAction: ActionFn;
  savingCrmNote: boolean;
  resolveFollowAction: ActionFn;
  resolvingFollow: boolean;
  advanceActiveCrmStage: (stage?: FollowupStageId | null) => void;
}) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-1.5">
      <span className="shrink-0 rounded-[4px] bg-card px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-muted uppercase">
        CRM
        {openFollowups.length > 1
          ? ` ${Math.max(1, openFollowups.findIndex((item) => item.id === activeFollowup.id) + 1)}/${openFollowups.length}`
          : ""}
      </span>
      <InboxCrmStripActiveToolbarStage
        active={active}
        activeFollowup={activeFollowup}
        crmStageAction={crmStageAction}
        movingCrmStage={movingCrmStage}
        crmTriageAdvanceIntentRef={crmTriageAdvanceIntentRef}
        advanceActiveCrmStage={advanceActiveCrmStage}
      />
      <InboxCrmStripActiveToolbarNote
        active={active}
        activeFollowup={activeFollowup}
        crmNoteAction={crmNoteAction}
        savingCrmNote={savingCrmNote}
      />
      <InboxCrmStripActiveToolbarResolve
        active={active}
        activeFollowup={activeFollowup}
        resolveFollowAction={resolveFollowAction}
        resolvingFollow={resolvingFollow}
      />
    </div>
  );
}