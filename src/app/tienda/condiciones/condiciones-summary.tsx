import { ConditionsSummaryList } from "@/app/tienda/condiciones/condiciones-summary-list";
import { ConditionsSummaryNav } from "@/app/tienda/condiciones/condiciones-summary-nav";
export function ConditionsSummary() {
  return (
    <section className="store-rise elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-3" style={{ animationDelay: "120ms" }} aria-labelledby="en-corto">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Resumen</p>
      <h2 id="en-corto" className="mt-0.5 text-sm font-semibold">En corto</h2>
      <ConditionsSummaryList />
      <ConditionsSummaryNav />
    </section>
  );
}
