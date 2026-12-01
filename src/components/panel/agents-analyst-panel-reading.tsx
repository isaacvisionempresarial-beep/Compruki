import type { AnalystReading } from "@/server/agent-tools";

export function AgentsAnalystPanelReading({ analystReading }: { analystReading: AnalystReading }) {
  return (
    <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Lectura</p>
      <h3 className="mt-0.5 text-sm font-semibold">
        Vista previa · fuente {analystReading.via === "openai" ? "OpenAI" : "cifras"}
        {analystReading.costEstimateCop > 0
          ? ` · costo est. ${analystReading.costEstimateCop} COP`
          : ""}
      </h3>
      <ul className="mt-2 space-y-1.5 text-sm text-muted">
        {analystReading.bullets.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  );
}