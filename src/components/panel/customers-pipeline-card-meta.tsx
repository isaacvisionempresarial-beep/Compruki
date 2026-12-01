import { crmCtrl as ctrl } from "@/components/panel/customers-screen-shared";
import { PipelineCardMetaDue } from "@/components/panel/customers-pipeline-card-meta-due";
import { PipelineCardMetaPriority } from "@/components/panel/customers-pipeline-card-meta-priority";
import type { PipelineCardMetaFormProps } from "@/components/panel/customers-pipeline-card-meta-props";
import { updateFollowupMetaAction } from "@/server/followup-actions";

export function PipelineCardMetaForm({
  task,
  crmProReady,
  assignees,
  boardFilterField,
}: PipelineCardMetaFormProps) {
  if (!crmProReady) return null;

  return (
    <form action={updateFollowupMetaAction} className="mt-1 space-y-1">
      {boardFilterField}
      <input type="hidden" name="id" value={task.id} />
      <select
        name="assignedTo"
        defaultValue={task.assignedTo}
        className={ctrl}
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
      >
        <option value="">Sin asignar</option>
        {assignees.map((person) => (
          <option key={person.userId} value={person.userId}>
            {person.name}
          </option>
        ))}
      </select>
      <PipelineCardMetaPriority task={task} />
      <PipelineCardMetaDue task={task} />
    </form>
  );
}