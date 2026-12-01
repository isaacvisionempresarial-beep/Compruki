import { followupStageLabel, forwardFollowupStage } from "@/lib/crm-pipeline";
import { crmBtn as btn } from "@/components/panel/customers-screen-shared";
import { PipelineCardStageSelect } from "@/components/panel/customers-pipeline-card-stage-select";
import { moveFollowupStageAction } from "@/server/followup-actions";
import type { PipelineCardStageControlsProps } from "@/components/panel/customers-pipeline-card-stage-props";

export function PipelineCardStageControls({
  task,
  pipelineReady,
  boardFilterField,
}: PipelineCardStageControlsProps) {
  if (!pipelineReady) return null;

  const nextStage = forwardFollowupStage(task.stage);

  return (
    <div className="mt-1 flex items-center gap-1">
      <PipelineCardStageSelect task={task} boardFilterField={boardFilterField} />
      {nextStage ? (
        <form action={moveFollowupStageAction} className="shrink-0">
          {boardFilterField}
          <input type="hidden" name="id" value={task.id} />
          <input type="hidden" name="stage" value={nextStage} />
          <button type="submit" className={btn} title={`Avanzar a ${followupStageLabel(nextStage)}`}>
            → {followupStageLabel(nextStage)}
          </button>
        </form>
      ) : null}
    </div>
  );
}
