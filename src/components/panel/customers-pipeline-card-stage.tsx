import {
  FOLLOWUP_OPEN_STAGES,
  followupStageLabel,
  forwardFollowupStage,
} from "@/lib/crm-pipeline";
import type { ReactNode } from "react";
import { crmBtn as btn, crmCtrl as ctrl } from "@/components/panel/customers-screen-shared";
import type { FollowupTask } from "@/server/followups";
import { moveFollowupStageAction } from "@/server/followup-actions";

export function PipelineCardStageControls({
  task,
  pipelineReady,
  boardFilterField,
}: {
  task: FollowupTask;
  pipelineReady: boolean;
  boardFilterField: ReactNode;
}) {
  if (!pipelineReady) return null;

  const nextStage = forwardFollowupStage(task.stage);

  return (
    <div className="mt-1 flex items-center gap-1">
      <form action={moveFollowupStageAction} className="min-w-0 flex-1">
        {boardFilterField}
        <input type="hidden" name="id" value={task.id} />
        <select
          name="stage"
          defaultValue={task.stage}
          className={ctrl}
          aria-label="Etapa"
          title="Cambia etapa (sincroniza Inbox)"
          onChange={(event) => event.currentTarget.form?.requestSubmit()}
        >
          {FOLLOWUP_OPEN_STAGES.map((stage) => (
            <option key={stage.id} value={stage.id}>
              {stage.label}
            </option>
          ))}
        </select>
      </form>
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