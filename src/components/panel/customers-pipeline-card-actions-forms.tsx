import type { ReactNode } from "react";
import { PipelineCardPriorityForm } from "@/components/panel/customers-pipeline-card-actions-priority";
import { PipelineCardResolveForms } from "@/components/panel/customers-pipeline-card-actions-resolve";
import type { FollowupTask } from "@/server/followups";

export function PipelineCardActionForms({ task, crmProReady, boardFilterField }: {
  task: FollowupTask; crmProReady: boolean; boardFilterField: ReactNode;
}) {
  return (
    <>
      {crmProReady && task.priority !== "high" ? <PipelineCardPriorityForm task={task} boardFilterField={boardFilterField} /> : null}
      <PipelineCardResolveForms id={task.id} boardFilterField={boardFilterField} />
    </>
  );
}
