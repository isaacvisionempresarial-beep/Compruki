import Link from "next/link";
import { publicationLabel } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import type { ExplorerShortlist } from "@/server/agent-explorer";

export function AgentsExplorerResults({ explorer }: { explorer: ExplorerShortlist }) {
  return (
    <>
      <p className="mt-2 text-sm text-muted">
        Selección: {explorer.results.length} producto{explorer.results.length === 1 ? "" : "s"}
        {explorer.query ? ` · «${explorer.query}»` : ""}
        {explorer.category ? ` · ${explorer.category}` : ""}
        {" · "}
        fuente {explorer.via === "openai" ? "OpenAI" : "local"}
        {explorer.costEstimateCop > 0 ? ` · costo est. ${explorer.costEstimateCop} COP` : ""}
      </p>

      {explorer.bullets.length > 0 ? (
        <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Lectura</p>
          <ul className="mt-1.5 space-y-1.5 text-sm text-muted">
            {explorer.bullets.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {explorer.results.length === 0 ? (
        <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">No hay coincidencias en el catálogo local.</p>
        </div>
      ) : (
        <ul className="mt-3 grid gap-2 md:grid-cols-2">
          {explorer.results.map((product) => (
            <li key={product.sku} className="elevate-1 rounded-[14px] border border-line bg-card px-4 py-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Ficha</p>
                  <h3 className="mt-0.5 text-sm font-semibold">{product.title}</h3>
                  <p className="mt-0.5 text-xs text-muted">
                    {product.sku}
                    {product.externalRef ? ` · ref ${product.externalRef}` : ""}
                  </p>
                </div>
                <span className="shrink-0 rounded-[10px] border border-line px-2 py-1 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
                  Local
                </span>
              </div>
              <p className="mt-2 text-sm text-muted">
                {product.category} · {publicationLabel(product)} · Precio de la ficha {formatCop(product.price)}
              </p>
              <p className="mt-1 text-sm">
                Margen estimado {formatCop(product.margin)}. No es dinero cobrado.
                {product.variants.length > 0 ? ` · ${product.variants.length} variantes` : ""}
              </p>
              <nav aria-label="Línea" className="mt-2 flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Línea</span>
                <Link
                  href={`/panel/catalogo/${encodeURIComponent(product.sku)}`}
                  className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
                >
                  Abrir en catálogo
                </Link>
              </nav>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}