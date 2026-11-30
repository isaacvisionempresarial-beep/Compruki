import type { BoardFilter, CrmAssignee } from "@/components/panel/customers-screen-shared";
import type { FollowupTask } from "@/server/followups";
import { PipelineCardSummary } from "@/components/panel/customers-pipeline-card-summary";
import { PipelineCardStageControls } from "@/components/panel/customers-pipeline-card-stage";
import { PipelineCardMetaForm } from "@/components/panel/customers-pipeline-card-meta";
import { PipelineCardActions } from "@/components/panel/customers-pipeline-card-actions";

export function PipelineCard({
  task,
  pipelineReady,
  crmProReady,
  assignees,
  assigneeLabel,
  canOpenInbox,
  boardFilter,
}: {
  task: FollowupTask;
  pipelineReady: boolean;
  crmProReady: boolean;
  assignees: CrmAssignee[];
  assigneeLabel: string;
  canOpenInbox: boolean;
  boardFilter: BoardFilter;
}) {
  const boardFilterField =
    boardFilter !== "all" ? <input type="hidden" name="f" value={boardFilter} /> : null;

  return (
    <li className="rounded-[8px] border border-line bg-canvas px-1.5 py-1.5">
      <PipelineCardSummary task={task} assigneeLabel={assigneeLabel} />
      <PipelineCardStageControls task={task} pipelineReady={pipelineReady} boardFilterField={boardFilterField} />
      <PipelineCardMetaForm
        task={task}
        crmProReady={crmProReady}
        assignees={assignees}
        boardFilterField={boardFilterField}
      />
      <PipelineCardActions
        task={task}
        crmProReady={crmProReady}
        canOpenInbox={canOpenInbox}
        boardFilterField={boardFilterField}
      />
    </li>
  );
}