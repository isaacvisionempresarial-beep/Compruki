"use client";

import {
  followupStageLabel,
  forwardFollowupStage,
  type FollowupStageId,
} from "@/lib/crm-pipeline";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { inboxBtn as btn } from "@/lib/inbox-shared";

export function InboxCrmStripActiveToolbarStageNext({
  activeFollowup,
  movingCrmStage,
  advanceActiveCrmStage,
}: {
  activeFollowup: PhoneFollowupChip;
  movingCrmStage: boolean;
  advanceActiveCrmStage: (stage?: FollowupStageId | null) => void;
}) {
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
}
