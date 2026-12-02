import { StatusPageActionControl } from "@/components/status-page-action";
import type { StatusPageProps } from "@/components/status-page-types";

const StatusPageActionGroup = ({ label, items }: { label: string; items: StatusPageProps["actions"] }) => items.length === 0 ? null : (
  <nav aria-label={label} className="flex flex-wrap items-center gap-2">
    <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{label}</span>
    {items.map((action) => <StatusPageActionControl key={action.label} action={action} />)}
  </nav>
);

export const StatusPageActions = ({ actions }: { actions: StatusPageProps["actions"] }) => (
  <div className="elevate-1 mt-3 space-y-2 rounded-[14px] border border-line bg-card px-3 py-3">
    <StatusPageActionGroup label="Herramientas" items={actions.filter((action) => action.primary)} />
    <StatusPageActionGroup label="Vista" items={actions.filter((action) => !action.primary)} />
  </div>
);
