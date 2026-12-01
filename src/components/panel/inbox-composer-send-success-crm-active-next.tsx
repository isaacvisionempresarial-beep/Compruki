"use client";

import { followupStageLabel } from "@/lib/crm-pipeline";
import { inboxBtn as btn } from "@/lib/inbox-shared";

export function InboxComposerSendSuccessCrmActiveNext({
  nextStage,
  movingCrmStage,
  advanceActiveCrmStage,
}: {
  nextStage: Parameters<typeof followupStageLabel>[0];
  movingCrmStage: boolean;
  advanceActiveCrmStage: (stage: Parameters<typeof followupStageLabel>[0]) => void;
}) {
  return (
    <button
      type="button"
      className={btn}
      title={`Avanzar a ${followupStageLabel(nextStage)} (tecla S)`}
      disabled={movingCrmStage}
      onClick={() => advanceActiveCrmStage(nextStage)}
    >
      {movingCrmStage ? "…" : `→ ${followupStageLabel(nextStage)}`}
    </button>
  );
}
