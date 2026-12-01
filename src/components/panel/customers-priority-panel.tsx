import {
  crmBtnPrimary as btnPrimary,
  type BoardFilter,
} from "@/components/panel/customers-screen-shared";
import { CustomersPriorityPanelList } from "@/components/panel/customers-priority-panel-list";
import type { FollowupPriority as AgentPriority } from "@/server/agent-followup-priority";
import { prioritizeFollowupsAction } from "@/server/followup-actions";

export function CustomersPriorityPanel({
  priority,
  ag07Enabled,
  tableReady,
  boardFilter,
  canOpenInbox,
}: {
  priority: AgentPriority | null;
  ag07Enabled: boolean;
  tableReady: boolean;
  boardFilter: BoardFilter;
  canOpenInbox: boolean;
}) {
  return (
    <section className="mt-4" aria-labelledby="prioridad">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">AG-07</p>
          <h2 id="prioridad" className="mt-0.5 text-sm font-bold">
            Priorizar
          </h2>
        </div>
        <form action={prioritizeFollowupsAction}>
          <button type="submit" disabled={!ag07Enabled} className={btnPrimary}>
            Priorizar
          </button>
        </form>
      </div>
      {priority ? (
        <CustomersPriorityPanelList
          priority={priority}
          tableReady={tableReady}
          boardFilter={boardFilter}
          canOpenInbox={canOpenInbox}
        />
      ) : null}
    </section>
  );
}
