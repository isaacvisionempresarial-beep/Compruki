"use client";

import { InboxCrmStripActiveToolbarStageNext } from "@/components/panel/inbox-crm-strip-active-toolbar-stage-next";
import { InboxCrmStripActiveToolbarStageSelect } from "@/components/panel/inbox-crm-strip-active-toolbar-stage-select";
import type { InboxCrmStripActiveToolbarStageProps } from "@/components/panel/inbox-crm-strip-active-toolbar-stage-props";

export function InboxCrmStripActiveToolbarStage({
  active,
  activeFollowup,
  crmStageAction,
  movingCrmStage,
  crmTriageAdvanceIntentRef,
  advanceActiveCrmStage,
}: InboxCrmStripActiveToolbarStageProps) {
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
      <InboxCrmStripActiveToolbarStageSelect
        activeFollowup={activeFollowup}
        movingCrmStage={movingCrmStage}
      />
      <InboxCrmStripActiveToolbarStageNext
        activeFollowup={activeFollowup}
        movingCrmStage={movingCrmStage}
        advanceActiveCrmStage={advanceActiveCrmStage}
      />
    </form>
  );
}
