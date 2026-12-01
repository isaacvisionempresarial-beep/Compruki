import type { ReactNode } from "react";
import { crmBtn as btn } from "@/components/panel/customers-screen-shared";
import type { FollowupTask } from "@/server/followups";
import { updateFollowupMetaAction } from "@/server/followup-actions";

export function PipelineCardPriorityForm({ task, boardFilterField }: { task: FollowupTask; boardFilterField: ReactNode }) {
  return (
    <form action={updateFollowupMetaAction}>
      {boardFilterField}
      <input type="hidden" name="id" value={task.id} />
      <input type="hidden" name="assignedTo" value={task.assignedTo} />
      <input type="hidden" name="dueAt" value={task.dueAt ? task.dueAt.slice(0, 10) : ""} />
      <input type="hidden" name="priority" value="high" />
      <button type="submit" className={btn} title="Marcar prioridad alta">Alta</button>
    </form>
  );
}
