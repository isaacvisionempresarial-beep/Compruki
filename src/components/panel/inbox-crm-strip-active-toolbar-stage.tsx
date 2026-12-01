"use client";

import {
  FOLLOWUP_OPEN_STAGES,
  followupStageLabel,
  forwardFollowupStage,
  type FollowupStageId,
} from "@/lib/crm-pipeline";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
import { inboxBtn as btn, inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { MutableRefObject } from "react";
import type { InboxConversation } from "@/server/whatsapp-inbox";

type ActionFn = (payload: FormData) => void;

export function InboxCrmStripActiveToolbarStage({
  active,
  activeFollowup,
  crmStageAction,
  movingCrmStage,
  crmTriageAdvanceIntentRef,
  advanceActiveCrmStage,
}: {
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip;
  crmStageAction: ActionFn;
  movingCrmStage: boolean;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  advanceActiveCrmStage: (stage?: FollowupStageId | null) => void;
}) {
  return (
    <form
      action={crmStageAction}
      className="flex shrink-0 items-center gap-1"
      onSubmit={() => {
        crmTriageAdvanceIntentRef.current = false;
      }}
    >
      <input type="hidden" name="conversationId" value={active?.id || ""} />
      <input type="hidden" name="followupId" value={activeFollowup.id} />
      <select
        name="stage"
        defaultValue={activeFollowup.stage}
        key={`${activeFollowup.id}-stage-${activeFollowup.stage}`}
        aria-label="Etapa CRM"
        title="Etapa del seguimiento (sincroniza chat)"
        disabled={movingCrmStage}
        className={cx(ctrl, "w-[6.8rem]")}
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
      >
        {FOLLOWUP_OPEN_STAGES.map((stage) => (
          <option key={stage.id} value={stage.id}>
            {stage.label}
          </option>
        ))}
      </select>
      {(() => {
        const nextStage = forwardFollowupStage(activeFollowup.stage);
        if (!nextStage) return null;
        return (
          <button
            type="button"
            className={btn}
            title={`Avanzar a ${followupStageLabel(nextStage)} (tecla S)`}
            disabled={movingCrmStage}
            onClick={() => advanceActiveCrmStage(nextStage)}
          >
            → {followupStageLabel(nextStage)}
          </button>
        );
      })()}
    </form>
  );
}