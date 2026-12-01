"use client";

import { InboxCrmStripActiveToolbarBadge } from "@/components/panel/inbox-crm-strip-active-toolbar-badge";
import { InboxCrmStripActiveToolbarNote } from "@/components/panel/inbox-crm-strip-active-toolbar-note";
import { InboxCrmStripActiveToolbarResolve } from "@/components/panel/inbox-crm-strip-active-toolbar-resolve";
import { InboxCrmStripActiveToolbarStage } from "@/components/panel/inbox-crm-strip-active-toolbar-stage";
import type { InboxCrmStripActiveToolbarProps } from "@/components/panel/inbox-crm-strip-active-toolbar-props";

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
}: InboxCrmStripActiveToolbarProps) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-1.5">
      <InboxCrmStripActiveToolbarBadge activeFollowup={activeFollowup} openFollowups={openFollowups} />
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
