export function AgentBudgetConfigFormHeaderBar({ cost, budget }: { cost: number; budget: number }) {
  if (budget <= 0) return null;
  return (
    <div className="mt-2" aria-hidden="true">
      <div className="h-1.5 overflow-hidden rounded-full bg-subtle">
        <div className="h-full rounded-full bg-accent" style={{ width: `${Math.min(100, Math.round((cost / budget) * 100))}%` }} />
      </div>
    </div>
  ); }
