import { FOLLOWUP_OPEN_STAGES } from "@/lib/crm-pipeline";
import { crmCtrl as ctrl } from "@/components/panel/customers-screen-shared";
import { moveFollowupStageAction } from "@/server/followup-actions";
import type { PipelineCardStageControlsProps } from "@/components/panel/customers-pipeline-card-stage-props";

export function PipelineCardStageSelect({
  task,
  boardFilterField,
}: Pick<PipelineCardStageControlsProps, "task" | "boardFilterField">) {
  return (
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
  );
}
