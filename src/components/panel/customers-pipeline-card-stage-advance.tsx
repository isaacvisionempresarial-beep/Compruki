import { followupStageLabel, forwardFollowupStage } from "@/lib/crm-pipeline";
import { crmBtn as btn } from "@/components/panel/customers-screen-shared";
import { moveFollowupStageAction } from "@/server/followup-actions";
import type { PipelineCardStageControlsProps } from "@/components/panel/customers-pipeline-card-stage-props";

type Props = { task: PipelineCardStageControlsProps["task"]; boardFilterField: PipelineCardStageControlsProps["boardFilterField"]; nextStage: NonNullable<ReturnType<typeof forwardFollowupStage>> };

export function PipelineCardStageAdvance({ task, boardFilterField, nextStage }: Props) {
  return (
    <form action={moveFollowupStageAction} className="shrink-0">
      {boardFilterField}
      <input type="hidden" name="id" value={task.id} />
      <input type="hidden" name="stage" value={nextStage} />
      <button type="submit" className={btn} title={`Avanzar a ${followupStageLabel(nextStage)}`}>→ {followupStageLabel(nextStage)}</button>
    </form>
  );
}
