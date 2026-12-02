import { type BoardFilter } from "@/components/panel/customers-screen-shared";
import { CustomersPriorityPanelListItem } from "@/components/panel/customers-priority-panel-list-item";
import type { FollowupPriority as AgentPriority } from "@/server/agent-followup-priority";

export function CustomersPriorityPanelListItems({ priority, tableReady, boardFilter, canOpenInbox }: { priority: NonNullable<AgentPriority>; tableReady: boolean; boardFilter: BoardFilter; canOpenInbox: boolean }) {
  if (priority.suggestions.length === 0) return <p className="mt-2 text-sm text-muted">Sin sugerencias.</p>;
  return (
    <ul className="mt-2 space-y-2">
      {priority.suggestions.map((item) => (
        <CustomersPriorityPanelListItem key={`${item.orderNumber}-${item.reason}`} item={item} tableReady={tableReady} boardFilter={boardFilter} canOpenInbox={canOpenInbox} />
      ))}
    </ul>
  );
}
