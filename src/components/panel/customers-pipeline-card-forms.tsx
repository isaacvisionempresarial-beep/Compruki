import type { BoardFilter, CrmAssignee } from "@/components/panel/customers-screen-shared";
import type { FollowupTask } from "@/server/followups";
import { PipelineCardStageControls } from "@/components/panel/customers-pipeline-card-stage";
import { PipelineCardMetaForm } from "@/components/panel/customers-pipeline-card-meta";
import { PipelineCardActions } from "@/components/panel/customers-pipeline-card-actions";

export function PipelineCardForms({ task, pipelineReady, crmProReady, assignees, canOpenInbox, boardFilter }: { task: FollowupTask; pipelineReady: boolean; crmProReady: boolean; assignees: CrmAssignee[]; canOpenInbox: boolean; boardFilter: BoardFilter }) {
  const boardFilterField = boardFilter !== "all" ? <input type="hidden" name="f" value={boardFilter} /> : null;
  return (
    <><PipelineCardStageControls task={task} pipelineReady={pipelineReady} boardFilterField={boardFilterField} />
      <PipelineCardMetaForm task={task} crmProReady={crmProReady} assignees={assignees} boardFilterField={boardFilterField} />
      <PipelineCardActions task={task} crmProReady={crmProReady} canOpenInbox={canOpenInbox} boardFilterField={boardFilterField} /></>
  );
}
