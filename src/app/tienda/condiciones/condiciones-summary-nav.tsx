import Link from "next/link";
import { conditionsToolsNote } from "@/app/tienda/condiciones/condiciones-content";
import { toolBase, tools } from "@/app/tienda/condiciones/condiciones-summary-tools";

export function ConditionsSummaryNav() {
  return (
    <>
      <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        {tools.map((tool) => (
          <Link key={tool.href} href={tool.href} title={tool.title} className={`${toolBase} ${tool.tone}`}>{tool.label}</Link>
        ))}
      </nav>
      <p className="mt-2 text-xs leading-5 text-muted">{conditionsToolsNote}</p>
    </>
  );
}
