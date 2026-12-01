"use client";

import type { InboxThreadHeaderToolbarProps } from "@/components/panel/inbox-thread-header-toolbar-props";
import { InboxThreadHeaderToolbarPipelineForm } from "@/components/panel/inbox-thread-header-toolbar-pipeline-form";

type Props = Pick<
  InboxThreadHeaderToolbarProps,
  "active" | "stageAction" | "staging" | "activeFollowup" | "crmById" | "assigning" | "renaming"
>;

export function InboxThreadHeaderToolbarPipeline({
  active,
  stageAction,
  staging,
  activeFollowup,
  crmById,
  assigning,
  renaming,
}: Props) {
  return (
    <>
      <InboxThreadHeaderToolbarPipelineForm
        active={active}
        stageAction={stageAction}
        staging={staging}
        activeFollowup={activeFollowup}
        crmById={crmById}
      />
      {(assigning || staging || renaming) && (
        <span className="shrink-0 text-[10px] text-muted">Guardando…</span>
      )}
    </>
  );
}
