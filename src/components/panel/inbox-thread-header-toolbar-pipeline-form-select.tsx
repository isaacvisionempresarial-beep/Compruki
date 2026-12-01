"use client";

import { FOLLOWUP_OPEN_STAGES } from "@/lib/crm-pipeline";
import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function InboxThreadHeaderToolbarPipelineFormSelect({
  active,
  staging,
  hasFollowup,
}: {
  active: InboxConversation;
  staging: boolean;
  hasFollowup: boolean;
}) {
  if (hasFollowup) {
    return <input type="hidden" name="stage" value={active.pipelineStage} />;
  }

  return (
    <select
      name="stage"
      defaultValue={active.pipelineStage}
      key={`${active.id}-s-${active.pipelineStage}`}
      aria-label="Etapa"
      title="Etapa del chat (CRM: solo la misma etapa anterior)"
      disabled={staging}
      className={cx(ctrl, "w-[6rem]")}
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
