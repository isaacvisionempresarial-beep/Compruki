import {
  type BoardFilter,
} from "@/components/panel/customers-screen-shared";
import { CustomersPriorityPanelListItem } from "@/components/panel/customers-priority-panel-list-item";
import type { FollowupPriority as AgentPriority } from "@/server/agent-followup-priority";

export function CustomersPriorityPanelList({
  priority,
  tableReady,
  boardFilter,
  canOpenInbox,
}: {
  priority: NonNullable<AgentPriority>;
  tableReady: boolean;
  boardFilter: BoardFilter;
  canOpenInbox: boolean;
}) {
  return (
    <div className="elevate-1 mt-3 rounded-[12px] border border-line bg-card px-3 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
        Fuente: {priority.via === "openai" ? "OpenAI" : "plantilla"}
      </p>
      {priority.suggestions.length === 0 ? (
        <p className="mt-2 text-sm text-muted">Sin sugerencias.</p>
      ) : (
        <ul className="mt-2 space-y-2">
          {priority.suggestions.map((item) => (
            <CustomersPriorityPanelListItem
              key={`${item.orderNumber}-${item.reason}`}
              item={item}
              tableReady={tableReady}
              boardFilter={boardFilter}
              canOpenInbox={canOpenInbox}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
