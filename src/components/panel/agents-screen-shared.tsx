import type { AgentCenterView } from "@/server/agent-gateway";

export function agentIsOn(view: AgentCenterView, agentId: string) {
  const role = view.roles.find((item) => item.id === agentId);
  if (!role?.config) return true;
  return role.config.enabled === true;
}

export function StatusChip({
  label,
  ok,
  positive = false,
}: {
  label: string;
  ok: boolean;
  positive?: boolean;
}) {
  const tone = ok || positive ? "border-line text-ink" : "border-line text-muted";
  return (
    <span className={`inline-flex h-9 items-center rounded-[10px] border bg-card px-3 text-xs font-semibold ${tone}`}>
      <span
        className={`mr-2 h-2 w-2 rounded-full ${ok ? "bg-accent" : positive ? "bg-accent" : "bg-coral"}`}
        aria-hidden="true"
      />
      {label}: {ok ? "sí" : positive ? "sí" : "no"}
    </span>
  );
}

export { MoneyStat, Stat } from "@/components/panel/agents-screen-shared-stats";

export function pct(rate: number) {
  return `${Math.round(rate * 1000) / 10} %`;
}
