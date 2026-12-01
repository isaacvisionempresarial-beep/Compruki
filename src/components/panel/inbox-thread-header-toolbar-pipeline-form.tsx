"use client";

import type { InboxThreadHeaderToolbarProps } from "@/components/panel/inbox-thread-header-toolbar-props";
import { confirmPipelineStageChange } from "@/components/panel/inbox-thread-header-toolbar-pipeline-form-confirm";
import { InboxThreadHeaderToolbarPipelineFormStatus } from "@/components/panel/inbox-thread-header-toolbar-pipeline-form-status";
import { InboxThreadHeaderToolbarPipelineFormSelect } from "@/components/panel/inbox-thread-header-toolbar-pipeline-form-select";

type Props = Pick<
  InboxThreadHeaderToolbarProps,
  "active" | "stageAction" | "staging" | "activeFollowup" | "crmById"
>;

export function InboxThreadHeaderToolbarPipelineForm({ active, stageAction, staging, activeFollowup, crmById }: Props) {
  return (
    <form
      action={stageAction}
      className="flex shrink-0 items-center gap-1"
      onSubmit={(event) => confirmPipelineStageChange(event, { active, activeFollowup, crmById })}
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