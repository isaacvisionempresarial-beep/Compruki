import { followupStageLabel, forwardFollowupStage } from "@/lib/crm-pipeline";
import { crmBtn as btn } from "@/components/panel/customers-screen-shared";
import { moveFollowupStageAction } from "@/server/followup-actions-crud-meta";
import type { PipelineCardStageControlsProps } from "@/components/panel/customers-pipeline-card-stage-props";

type Props = {
  task: PipelineCardStageControlsProps["task"];
  boardFilterField: PipelineCardStageControlsProps["boardFilterField"];
  nextStage: NonNullable<ReturnType<typeof forwardFollowupStage>>;
};

export function PipelineCardStageAdvance({ task, boardFilterField, nextStage }: Props) {
  const label = followupStageLabel(nextStage);
  return (
    <form action={moveFollowupStageAction} className="shrink-0">
      {boardFilterField}
      <input type="hidden" name="id" value={task.id} />
      <input type="hidden" name="stage" value={nextStage} />
      <button type="submit" className={`${btn} min-w-6 px-1`} title={`Avanzar a ${label}`} aria-label={`Avanzar a ${label}`}>
        →
      </button>
    </form>
  );
}
