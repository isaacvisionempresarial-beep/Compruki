import { crmCtrl as ctrl } from "@/components/panel/customers-screen-shared";
import type { PipelineCardMetaFormProps } from "@/components/panel/customers-pipeline-card-meta-props";

export function PipelineCardMetaPriority({ task }: Pick<PipelineCardMetaFormProps, "task">) {
  return (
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
  );
}