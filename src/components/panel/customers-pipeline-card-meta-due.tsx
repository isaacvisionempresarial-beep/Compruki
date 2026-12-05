import { crmBtn as btn } from "@/components/panel/customers-screen-shared";
import type { FollowupTask } from "@/server/followups";

export function PipelineCardMetaDue({ task }: { task: FollowupTask }) {
  return (
    <div className="grid grid-cols-4 gap-0.5">
      <button type="submit" name="duePreset" value="today" className={btn} title="Vence hoy">Hoy</button>
      <button type="submit" name="duePreset" value="tomorrow" className={btn} title="Vence mañana">+1</button>
      <button type="submit" name="duePreset" value="plus2" className={btn} title="Vence en 2 días">+2</button>
      <button type="submit" name="duePreset" value="plus7" className={btn} title="Vence en 7 días">+7</button>
      {task.dueAt ? (
        <button type="submit" name="duePreset" value="clear" className={`${btn} col-span-4`} title="Quitar fecha">Sin fecha</button>
      ) : null}
    </div>
  );
}
