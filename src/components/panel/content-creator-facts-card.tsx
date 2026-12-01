import type { ProductFacts } from "@/server/agent-content";

export function ContentCreatorFactsCard({ facts }: { facts: ProductFacts }) {
  return (
    <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Hechos</p>
      <h3 className="mt-0.5 text-sm font-semibold">Hechos verificables · {facts.sku}</h3>
      <ul className="mt-2 space-y-1 text-sm text-muted">
        <li>{facts.title}{facts.category ? ` · ${facts.category}` : ""} · Precio de la ficha {facts.priceLabel}. No es dinero cobrado.</li>
        <li>{facts.published ? "Publicado" : "Sin publicar"}{facts.available ? "" : " · No disponible"}{facts.variants.length > 0 ? ` · ${facts.variants.length} variantes` : ""}</li>
        {facts.brandNotes.map((note) => <li key={note}>{note}</li>)}
      </ul>
    </div>
  );
}
