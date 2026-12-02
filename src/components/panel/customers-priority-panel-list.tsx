import { type BoardFilter } from "@/components/panel/customers-screen-shared";
import { CustomersPriorityPanelListItems } from "@/components/panel/customers-priority-panel-list-items";
import type { FollowupPriority as AgentPriority } from "@/server/agent-followup-priority";

export function CustomersPriorityPanelList({ priority, tableReady, boardFilter, canOpenInbox }: { priority: NonNullable<AgentPriority>; tableReady: boolean; boardFilter: BoardFilter; canOpenInbox: boolean }) {
  return (
    <div className="elevate-1 mt-3 rounded-[12px] border border-line bg-card px-3 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Fuente: {priority.via === "openai" ? "OpenAI" : "plantilla"}</p>
      <CustomersPriorityPanelListItems priority={priority} tableReady={tableReady} boardFilter={boardFilter} canOpenInbox={canOpenInbox} />
    </div>
  );
}
