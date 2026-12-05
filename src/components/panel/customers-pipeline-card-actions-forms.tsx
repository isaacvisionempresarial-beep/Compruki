import type { ReactNode } from "react";
import { PipelineCardResolveForms } from "@/components/panel/customers-pipeline-card-actions-resolve";
import type { FollowupTask } from "@/server/followups";

export function PipelineCardActionForms({
  task, crmProReady, boardFilterField,
}: {
  task: FollowupTask;
  crmProReady: boolean;
  boardFilterField: ReactNode;
}) {
  void crmProReady;
  return <PipelineCardResolveForms id={task.id} boardFilterField={boardFilterField} />;
}
