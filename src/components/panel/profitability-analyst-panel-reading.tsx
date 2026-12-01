import type { AnalystReading } from "@/server/agent-tools";

export function ProfitabilityAnalystPanelReading({
  reading,
  agentError,
}: {
  reading?: AnalystReading | null;
  agentError?: string | null;
}) {
  return (
    <>
      {agentError ? (
        <p role="alert" className="mt-2 text-[12px] font-medium text-danger">
          {agentError}
        </p>
      ) : null}

      {reading ? (
        <div className="mt-2 rounded-[8px] border border-line bg-canvas px-2.5 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
            Lectura · {reading.via === "openai" ? "modelo" : "cifras"}
            {reading.costEstimateCop > 0 ? ` · est. ${reading.costEstimateCop} COP` : ""}
          </p>
          <ul className="mt-1 space-y-1 text-[12px] leading-snug text-ink">
            {reading.bullets.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </>
  );
}
