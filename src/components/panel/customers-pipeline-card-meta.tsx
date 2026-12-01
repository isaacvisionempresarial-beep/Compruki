import type { ReactNode } from "react";
import { crmCtrl as ctrl, type CrmAssignee } from "@/components/panel/customers-screen-shared";
import { PipelineCardMetaDue } from "@/components/panel/customers-pipeline-card-meta-due";
import type { FollowupTask } from "@/server/followups";
import { updateFollowupMetaAction } from "@/server/followup-actions";

export function PipelineCardMetaForm({
  task,
  crmProReady,
  assignees,
  boardFilterField,
}: {
  task: FollowupTask;
  crmProReady: boolean;
  assignees: CrmAssignee[];
  boardFilterField: ReactNode;
}) {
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
      <div className="grid grid-cols-2 gap-1">
        <select
          name="priority"
          defaultValue={task.priority}
          className={ctrl}
          title="Prioridad"
          onChange={(event) => event.currentTarget.form?.requestSubmit()}
        >
          <option value="low">Baja</option>
          <option value="normal">Normal</option>
          <option value="high">Alta</option>
        </select>
        <input
          type="date"
          name="dueAt"
          defaultValue={task.dueAt ? task.dueAt.slice(0, 10) : ""}
          className={ctrl}
          onChange={(event) => event.currentTarget.form?.requestSubmit()}
        />
      </div>
      <PipelineCardMetaDue task={task} />
    </form>
  );
}
