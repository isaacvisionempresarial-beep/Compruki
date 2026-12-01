import type { OrderReading } from "@/server/agent-order-reading";

export function OrderReadingPanelResult({ reading }: { reading: OrderReading }) {
  return (
    <div className="mt-2 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
        Fuente: {reading.via === "openai" ? "OpenAI" : "cifras"}
        {reading.costEstimateCop > 0 ? ` · costo est. ${reading.costEstimateCop} COP` : ""}
      </p>
      <ul className="mt-1.5 space-y-1.5 text-sm text-muted">
        {reading.bullets.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  );
}
