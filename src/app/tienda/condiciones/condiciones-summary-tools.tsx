import Link from "next/link";
import { conditionsToolsNote } from "@/app/tienda/condiciones/condiciones-content";

export function ConditionsSummaryTools() {
  return (
    <>
      <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <Link
          href="/tienda"
          title="Volver no registra pedido ni cobra."
          className="inline-flex h-9 items-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark"
        >
          Volver a la tienda
        </Link>
        <Link
          href="/tienda/consultar"
          title="Consultar no cobra ni cambia el total guardado."
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold"
        >
          Consultar pedido
        </Link>
        <Link
          href="/tienda/privacidad"
          title="Leerla no registra pedido ni cobra."
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold"
        >
          Privacidad
        </Link>
      </nav>
      <p className="mt-2 text-xs leading-5 text-muted">{conditionsToolsNote}</p>
    </>
  );
}
