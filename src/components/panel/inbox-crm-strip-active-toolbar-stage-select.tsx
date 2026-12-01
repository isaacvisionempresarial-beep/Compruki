"use client";

import { FOLLOWUP_OPEN_STAGES } from "@/lib/crm-pipeline";
import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxCrmStripActiveToolbarStageProps } from "@/components/panel/inbox-crm-strip-active-toolbar-stage-props";

export function InboxCrmStripActiveToolbarStageSelect({
  activeFollowup,
  movingCrmStage,
}: Pick<InboxCrmStripActiveToolbarStageProps, "activeFollowup" | "movingCrmStage">) {
  return (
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
  );
}
