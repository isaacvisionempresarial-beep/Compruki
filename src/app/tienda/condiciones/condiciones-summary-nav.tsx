import Link from "next/link";
import { conditionsToolsNote } from "@/app/tienda/condiciones/condiciones-content";

const base = "inline-flex h-9 items-center rounded-[10px] px-3 text-sm font-semibold";
const outline = "border border-line bg-canvas";
const tools = [
  { href: "/tienda", title: "Volver no registra pedido ni cobra.", label: "Volver a la tienda", tone: "bg-primary text-on-dark" },
  { href: "/tienda/consultar", title: "Consultar no cobra ni cambia el total guardado.", label: "Consultar pedido", tone: outline },
  { href: "/tienda/privacidad", title: "Leerla no registra pedido ni cobra.", label: "Privacidad", tone: outline },
];

export function ConditionsSummaryNav() {
  return (
    <>
      <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        {tools.map((tool) => (
          <Link key={tool.href} href={tool.href} title={tool.title} className={`${base} ${tool.tone}`}>
            {tool.label}
          </Link>
        ))}
      </nav>
      <p className="mt-2 text-xs leading-5 text-muted">{conditionsToolsNote}</p>
    </>
  );
}
