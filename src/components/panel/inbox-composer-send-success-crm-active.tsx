"use client";

import { InboxComposerSendSuccessCrmSnooze } from "@/components/panel/inbox-composer-send-success-crm-snooze";
import { InboxComposerSendSuccessCrmDone } from "@/components/panel/inbox-composer-send-success-crm-done";
import {
  followupStageLabel,
  forwardFollowupStage,
  type FollowupStageId,
} from "@/lib/crm-pipeline";
import { inboxBtn as btn } from "@/lib/inbox-shared";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";

type ActionFn = (payload: FormData) => void;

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
}: {
  active: InboxConversation;
  activeFollowup: PhoneFollowupChip;
  resolvingFollow: boolean;
  resolveFollowAction: ActionFn;
  advanceActiveCrmStage: (stage?: FollowupStageId | null) => void;
  snoozeActiveCrm: (due: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
  markActiveCrmHigh: () => void;
  movingCrmStage: boolean;
  savingCrmMeta: boolean;
}) {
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
