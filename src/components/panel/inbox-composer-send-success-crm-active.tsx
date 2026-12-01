"use client";

import { InboxComposerSendSuccessCrmSnooze } from "@/components/panel/inbox-composer-send-success-crm-snooze";
import { InboxComposerSendSuccessCrmDone } from "@/components/panel/inbox-composer-send-success-crm-done";
import { InboxComposerSendSuccessCrmActiveNext } from "@/components/panel/inbox-composer-send-success-crm-active-next";
import type { InboxComposerSendSuccessCrmActiveProps } from "@/components/panel/inbox-composer-send-success-crm-active-props";
import { forwardFollowupStage } from "@/lib/crm-pipeline";

export function InboxComposerSendSuccessCrmActive({
  active,
  activeFollowup,
  resolvingFollow,
  resolveFollowAction,
  advanceActiveCrmStage,
  snoozeActiveCrm,
  markActiveCrmHigh,
  movingCrmStage,
  savingCrmMeta,
}: InboxComposerSendSuccessCrmActiveProps) {
  const nextStage = forwardFollowupStage(activeFollowup.stage);

  return (
    <>
      <InboxComposerSendSuccessCrmDone
        active={active}
        activeFollowup={activeFollowup}
        resolvingFollow={resolvingFollow}
        resolveFollowAction={resolveFollowAction}
      />
      {nextStage ? (
        <InboxComposerSendSuccessCrmActiveNext
          nextStage={nextStage}
          movingCrmStage={movingCrmStage}
          advanceActiveCrmStage={advanceActiveCrmStage}
        />
      ) : null}
      <InboxComposerSendSuccessCrmSnooze
        activeFollowup={activeFollowup}
        snoozeActiveCrm={snoozeActiveCrm}
        markActiveCrmHigh={markActiveCrmHigh}
        savingCrmMeta={savingCrmMeta}
      />
    </>
  );
}
