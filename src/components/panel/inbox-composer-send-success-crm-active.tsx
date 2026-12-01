"use client";

import { InboxComposerSendSuccessCrmSnooze } from "@/components/panel/inbox-composer-send-success-crm-snooze";
import { InboxComposerSendSuccessCrmDone } from "@/components/panel/inbox-composer-send-success-crm-done";
import { InboxComposerSendSuccessCrmActiveNext } from "@/components/panel/inbox-composer-send-success-crm-active-next";
import type { InboxComposerSendSuccessCrmActiveProps } from "@/components/panel/inbox-composer-send-success-crm-active-props";
import { forwardFollowupStage } from "@/lib/crm-pipeline";

export function InboxComposerSendSuccessCrmActive(p: InboxComposerSendSuccessCrmActiveProps) {
  const nextStage = forwardFollowupStage(p.activeFollowup.stage);

  return (
    <>
      <InboxComposerSendSuccessCrmDone active={p.active} activeFollowup={p.activeFollowup} resolvingFollow={p.resolvingFollow} resolveFollowAction={p.resolveFollowAction} />
      {nextStage ? <InboxComposerSendSuccessCrmActiveNext nextStage={nextStage} movingCrmStage={p.movingCrmStage} advanceActiveCrmStage={p.advanceActiveCrmStage} /> : null}
      <InboxComposerSendSuccessCrmSnooze activeFollowup={p.activeFollowup} snoozeActiveCrm={p.snoozeActiveCrm} markActiveCrmHigh={p.markActiveCrmHigh} savingCrmMeta={p.savingCrmMeta} />
    </>
  );
}
