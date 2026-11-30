"use client";

import { ContentCreatorFactsDrafts } from "@/components/panel/content-creator-facts-drafts";
import { ContentCreatorSavedList } from "@/components/panel/content-creator-saved-list";
import type { ContentDraft, ProductFacts, SavedContentDraft } from "@/server/agent-content";
import { generateContentDraftsAction } from "@/server/agent-panel-actions";

export function ContentCreatorPanel({
  products,
  selectedSku,
  facts,
  drafts,
  saved,
  preserveQuery = "",
  preserveCategory = "",
  enabled = true,
  canTurnOn = false,
}: {
  products: Array<{ sku: string; title: string }>;
  selectedSku: string;
  facts: ProductFacts | null;
  drafts: ContentDraft[];
  saved: SavedContentDraft[];
  preserveQuery?: string;
  preserveCategory?: string;
  enabled?: boolean;
  canTurnOn?: boolean;
}) {
  return (
    <section className="mt-6" aria-labelledby="creador">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Borradores</p>
      <h2 id="creador" className="mt-0.5 text-base font-bold">
        Creador de contenido
      </h2>
      <p className="mt-1 text-sm text-muted">
        AG-03: si OpenAI responde, arma borradores con el modelo; si no, usa plantilla. Solo hechos del catálogo.
        Generar o guardar deja corrida en el historial. Generar no publica. Guardar no cambia el
        precio de la ficha.{" "}
        {canTurnOn
          ? "El borrador espera tu aprobación para escribirse en el catálogo."
          : "No escribe el catálogo. Lo aprueba el propietario."}
      </p>
      {!enabled ? (
        <p role="status" className="mt-2 text-sm font-medium text-coral">
          {canTurnOn
            ? "AG-03 está apagado. Actívalo en Presupuesto y activación."
            : "AG-03 está apagado. Lo enciende el propietario en Presupuesto y activación."}
        </p>
      ) : null}

      <form
        action={generateContentDraftsAction}
        className="elevate-1 mt-3 grid gap-2 rounded-[14px] border border-line bg-card px-4 py-3 sm:grid-cols-[1fr_auto]"
      >
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase sm:col-span-2">Generar</p>
        {preserveQuery ? <input type="hidden" name="q" value={preserveQuery} /> : null}
        {preserveCategory ? <input type="hidden" name="categoria" value={preserveCategory} /> : null}
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">Producto</span>
          <select
            name="sku"
            defaultValue={selectedSku}
            disabled={!enabled}
            className="h-10 w-full rounded-[10px] border border-line bg-card px-3 text-sm focus:border-accent focus:outline-none disabled:opacity-55"
          >
            <option value="">Elige un SKU</option>
            {products.map((product) => (
              <option key={product.sku} value={product.sku}>
                {product.title} · {product.sku}
              </option>
            ))}
          </select>
        </label>
        <nav aria-label="Consulta" className="flex flex-wrap items-end gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
          <button
            type="submit"
            title="Generar no publica."
            disabled={!enabled}
            className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55"
          >
            Generar borradores
          </button>
        </nav>
      </form>

      {!selectedSku ? (
        <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">Elige un producto y genera borradores (OpenAI o plantilla).</p>
        </div>
      ) : !facts ? (
        <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3" role="alert">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm font-medium text-danger">No encontré ese SKU en el catálogo local.</p>
        </div>
      ) : (
        <ContentCreatorFactsDrafts facts={facts} drafts={drafts} enabled={enabled} />
      )}

      <ContentCreatorSavedList saved={saved} />
    </section>
  );
}