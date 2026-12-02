import Link from "next/link";
import type { ExplorerShortlist } from "@/server/agent-explorer";

const linkCls = "inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle";

export function AgentsExplorerResultsCardHead({ product }: { product: ExplorerShortlist["results"][number] }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div><p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Ficha</p><h3 className="mt-0.5 text-sm font-semibold">{product.title}</h3><p className="mt-0.5 text-xs text-muted">{product.sku}{product.externalRef ? ` · ref ${product.externalRef}` : ""}</p></div>
      <span className="shrink-0 rounded-[10px] border border-line px-2 py-1 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Local</span>
    </div>
  );
}

export function AgentsExplorerResultsCardNav({ sku }: { sku: string }) {
  return <nav aria-label="Línea" className="mt-2 flex flex-wrap items-center gap-2"><span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Línea</span><Link href={`/panel/catalogo/${encodeURIComponent(sku)}`} className={linkCls}>Abrir en catálogo</Link></nav>;
}
