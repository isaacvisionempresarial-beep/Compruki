import { forwardFollowupStage } from "@/lib/crm-pipeline";
import { PipelineCardStageAdvance } from "@/components/panel/customers-pipeline-card-stage-advance";
import { PipelineCardStageSelect } from "@/components/panel/customers-pipeline-card-stage-select";
import type { PipelineCardStageControlsProps } from "@/components/panel/customers-pipeline-card-stage-props";

export function PipelineCardStageControls({ task, pipelineReady, boardFilterField }: PipelineCardStageControlsProps) {
  if (!pipelineReady) return null;

  const nextStage = forwardFollowupStage(task.stage);

  return (
    <div className="mt-1 flex items-center gap-1">
      <PipelineCardStageSelect task={task} boardFilterField={boardFilterField} />
      {nextStage ? <PipelineCardStageAdvance task={task} boardFilterField={boardFilterField} nextStage={nextStage} /> : null}
    </div>
  );
}
