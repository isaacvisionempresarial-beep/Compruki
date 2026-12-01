import { ConditionsSummaryNav } from "@/app/tienda/condiciones/condiciones-summary-nav";
import { summaryPoints } from "@/app/tienda/condiciones/condiciones-summary-points";

export function ConditionsSummary() {
  return (
    <section
      className="store-rise elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-3"
      style={{ animationDelay: "120ms" }} aria-labelledby="en-corto"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Resumen</p>
      <h2 id="en-corto" className="mt-0.5 text-sm font-semibold">En corto</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-3">
        {summaryPoints.map((point) => (
          <li key={point.title}>
            <span className="font-semibold text-sm">{point.title}</span>
            <span className="mt-0.5 block text-xs leading-5 text-muted">{point.text}</span>
          </li>
        ))}
      </ul>
      <ConditionsSummaryNav />
    </section>
  );
}
