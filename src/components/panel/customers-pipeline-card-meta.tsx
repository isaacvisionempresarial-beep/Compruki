import { crmCtrl as ctrl } from "@/components/panel/customers-screen-shared";
import { PipelineCardMetaDue } from "@/components/panel/customers-pipeline-card-meta-due";
import type { PipelineCardMetaFormProps } from "@/components/panel/customers-pipeline-card-meta-props";
import { updateFollowupMetaAction } from "@/server/followup-actions-crud-meta-update";

export function PipelineCardMetaForm({ task, crmProReady, assignees, boardFilterField }: PipelineCardMetaFormProps) {
  if (!crmProReady) return null;
  return (
    <form action={updateFollowupMetaAction} className="mt-1 space-y-1">
      {boardFilterField}
      <input type="hidden" name="id" value={task.id} />
      <div className="grid grid-cols-3 gap-1">
        <select
          name="assignedTo"
          defaultValue={task.assignedTo}
          className={ctrl}
          title="Asignado"
          aria-label="Asignado"
          onChange={(event) => event.currentTarget.form?.requestSubmit()}
        >
          <option value="">Sin asignar</option>
          {assignees.map((person) => (
            <option key={person.userId} value={person.userId}>{person.name}</option>
          ))}
        </select>
        <select
          name="priority"
          defaultValue={task.priority}
          className={ctrl}
          title="Prioridad"
          aria-label="Prioridad"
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
          title="Fecha"
          aria-label="Fecha de vencimiento"
          onChange={(event) => event.currentTarget.form?.requestSubmit()}
        />
      </div>
      <PipelineCardMetaDue task={task} />
    </form>
  );
}
