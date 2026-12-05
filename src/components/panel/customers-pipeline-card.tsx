import type { BoardFilter, CrmAssignee } from "@/components/panel/customers-screen-shared";
import type { FollowupTask } from "@/server/followups";
import { PipelineCardSummary } from "@/components/panel/customers-pipeline-card-summary";
import { PipelineCardForms } from "@/components/panel/customers-pipeline-card-forms";

export function PipelineCard({
  task, pipelineReady, crmProReady, assignees, assigneeLabel, canOpenInbox, boardFilter,
}: {
  task: FollowupTask;
  pipelineReady: boolean;
  crmProReady: boolean;
  assignees: CrmAssignee[];
  assigneeLabel: string;
  canOpenInbox: boolean;
  boardFilter: BoardFilter;
}) {
  return (
    <li className="rounded-[7px] border border-line bg-canvas px-1.5 py-1">
      <PipelineCardSummary task={task} assigneeLabel={assigneeLabel} />
      <PipelineCardForms
        task={task}
        pipelineReady={pipelineReady}
        crmProReady={crmProReady}
        assignees={assignees}
        canOpenInbox={canOpenInbox}
        boardFilter={boardFilter}
      />
    </li>
  );
}
