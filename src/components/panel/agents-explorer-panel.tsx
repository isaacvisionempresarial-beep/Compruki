import Link from "next/link";
import { publicationLabel } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import type { ExplorerShortlist } from "@/server/agent-explorer";
import { searchExplorerAction } from "@/server/agent-panel-actions";

export function AgentsExplorerPanel({
  explorer,
  creatorSku,
  enabled,
  canApproveCatalog,
}: {
  explorer: ExplorerShortlist;
  creatorSku: string;
  enabled: boolean;
  canApproveCatalog: boolean;
}) {
  return (
    <section className="mt-3" aria-labelledby="explorador">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Buscar</p>
      <h2 id="explorador" className="mt-0.5 text-base font-bold">
        Explorador de productos
      </h2>
      <p className="mt-1 text-sm text-muted">
        AG-02: shortlist del catálogo local; si OpenAI responde, ordena y resume. Fuente: {explorer.sourceLabel}.
        Buscar no cambia el catálogo ni cobra. No es Dropi en vivo.
        {canApproveCatalog ? "" : " El precio y la publicación los guarda el propietario."}
      </p>
      {!enabled ? (
        <p role="status" className="mt-2 text-sm font-medium text-coral">
          {canApproveCatalog
            ? "AG-02 está apagado. Actívalo en Presupuesto y activación."
            : "AG-02 está apagado. Lo enciende el propietario en Presupuesto y activación."}
        </p>
      ) : null}

      <form
        action={searchExplorerAction}
        className="elevate-1 mt-3 grid gap-2 rounded-[14px] border border-line bg-card px-4 py-3 sm:grid-cols-[1fr_12rem_auto]"
      >
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase sm:col-span-3">Filtro</p>
        {creatorSku ? <input type="hidden" name="sku" value={creatorSku} /> : null}
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">Buscar</span>
          <input
            name="q"
            defaultValue={explorer.query}
            disabled={!enabled}
            placeholder="SKU, título o variante"
            className="h-10 w-full rounded-[10px] border border-line bg-card px-3 text-sm focus:border-accent focus:outline-none disabled:opacity-55"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">Categoría</span>
          <select
            name="categoria"
            defaultValue={explorer.category}
            disabled={!enabled}
            className="h-10 w-full rounded-[10px] border border-line bg-card px-3 text-sm focus:border-accent focus:outline-none disabled:opacity-55"
          >
            <option value="">Todas</option>
            {explorer.categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
        <nav aria-label="Consulta" className="flex flex-wrap items-end gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
          <button
            type="submit"
            disabled={!enabled}
            className="inline-flex h-9 w-full items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55 sm:w-auto"
          >
            Buscar
          </button>
        </nav>
      </form>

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
    </section>
  );
}
