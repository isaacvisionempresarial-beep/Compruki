"use client";

import { InboxComposerSendSuccessCrmSnooze } from "@/components/panel/inbox-composer-send-success-crm-snooze";
import { InboxComposerSendSuccessCrmDone } from "@/components/panel/inbox-composer-send-success-crm-done";
import type { InboxComposerSendSuccessCrmActiveProps } from "@/components/panel/inbox-composer-send-success-crm-active-props";
import {
  followupStageLabel,
  forwardFollowupStage,
} from "@/lib/crm-pipeline";
import { inboxBtn as btn } from "@/lib/inbox-shared";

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
        <button
          type="button"
          className={btn}
          title={`Avanzar a ${followupStageLabel(nextStage)} (tecla S)`}
          disabled={movingCrmStage}
          onClick={() => advanceActiveCrmStage(nextStage)}
        >
          {movingCrmStage ? "…" : `→ ${followupStageLabel(nextStage)}`}
        </button>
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
