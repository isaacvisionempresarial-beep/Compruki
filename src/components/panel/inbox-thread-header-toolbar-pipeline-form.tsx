"use client";

import type { InboxThreadHeaderToolbarProps } from "@/components/panel/inbox-thread-header-toolbar-props";
import { followupStageLabel } from "@/lib/crm-pipeline";
import { InboxThreadHeaderToolbarPipelineFormStatus } from "@/components/panel/inbox-thread-header-toolbar-pipeline-form-status";
import { InboxThreadHeaderToolbarPipelineFormSelect } from "@/components/panel/inbox-thread-header-toolbar-pipeline-form-select";

type Props = Pick<
  InboxThreadHeaderToolbarProps,
  "active" | "stageAction" | "staging" | "activeFollowup" | "crmById"
>;

export function InboxThreadHeaderToolbarPipelineForm({
  active,
  stageAction,
  staging,
  activeFollowup,
  crmById,
}: Props) {
  return (
    <form
      action={stageAction}
      className="flex shrink-0 items-center gap-1"
      onSubmit={(event) => {
        if (activeFollowup) return;
        const nextStage = String(new FormData(event.currentTarget).get("stage") || "");
        if (!nextStage || nextStage === active.pipelineStage) return;
        const crmOpen = crmById[active.id]?.openCount ?? 0;
        if (crmOpen <= 1) return;
        const from = followupStageLabel(active.pipelineStage);
        const ok = window.confirm(
          `¿Cambiar etapa de ${from}? Hay ${crmOpen} seguimientos abiertos: solo se actualizan los que estaban en ${from}.`,
        );
        if (!ok) event.preventDefault();
      }}
    >
      <input type="hidden" name="conversationId" value={active.id} />
      <InboxThreadHeaderToolbarPipelineFormSelect
        active={active}
        staging={staging}
        hasFollowup={Boolean(activeFollowup)}
      />
      <InboxThreadHeaderToolbarPipelineFormStatus active={active} staging={staging} />
    </form>
  );
}
