import { crmBtn as btn } from "@/components/panel/customers-screen-shared";
import type { FollowupTask } from "@/server/followups";

export function PipelineCardMetaDue({ task }: { task: FollowupTask }) {
  return (
    <div className="flex flex-wrap gap-1">
      <button type="submit" name="duePreset" value="today" className={btn} title="Vence hoy">
        Hoy
      </button>
      <button type="submit" name="duePreset" value="tomorrow" className={btn} title="Vence mañana">
        Mañana
      </button>
      <button type="submit" name="duePreset" value="plus2" className={btn} title="Vence en 2 días">
        +2d
      </button>
      <button type="submit" name="duePreset" value="plus7" className={btn} title="Vence en 7 días">
        +7d
      </button>
      {task.dueAt ? (
        <button type="submit" name="duePreset" value="clear" className={btn} title="Quitar fecha">
          Sin fecha
        </button>
      ) : null}
    </div>
  );
}
