"use client";

import { startTransition } from "react";
import { InboxComposerSendSuccessCrmSnooze } from "@/components/panel/inbox-composer-send-success-crm-snooze";
import {
  followupStageLabel,
  forwardFollowupStage,
  type FollowupStageId,
} from "@/lib/crm-pipeline";
import { inboxBtn as btn, inboxBtnDark as btnDark } from "@/lib/inbox-shared";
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
      <button
        type="button"
        className={btnDark}
        title="Marcar seguimiento hecho (tecla H)"
        disabled={resolvingFollow}
        onClick={() => {
          if (!active?.id || !activeFollowup || resolvingFollow) return;
          const fd = new FormData();
          fd.set("conversationId", active.id);
          fd.set("followupId", activeFollowup.id);
          fd.set("status", "done");
          startTransition(() => {
            resolveFollowAction(fd);
          });
        }}
      >
        {resolvingFollow ? "…" : "Hecho"}
      </button>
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