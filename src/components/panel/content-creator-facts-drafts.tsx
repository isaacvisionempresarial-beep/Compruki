import { ContentCreatorDraftCard } from "@/components/panel/content-creator-draft-card";
import type { ContentDraft, ProductFacts } from "@/server/agent-content";

export function ContentCreatorFactsDrafts({
  facts,
  drafts,
  enabled,
}: {
  facts: ProductFacts;
  drafts: ContentDraft[];
  enabled: boolean;
}) {
  return (
    <>
      <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Hechos</p>
        <h3 className="mt-0.5 text-sm font-semibold">Hechos verificables · {facts.sku}</h3>
        <ul className="mt-2 space-y-1 text-sm text-muted">
          <li>
            {facts.title}
            {facts.category ? ` · ${facts.category}` : ""} · Precio de la ficha {facts.priceLabel}. No es dinero
            cobrado.
          </li>
          <li>
            {facts.published ? "Publicado" : "Sin publicar"}
            {facts.available ? "" : " · No disponible"}
            {facts.variants.length > 0 ? ` · ${facts.variants.length} variantes` : ""}
          </li>
          {facts.brandNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>

      <p className="mt-3 text-sm text-muted">
        Vista previa · fuente {drafts[0]?.source === "openai" ? "OpenAI" : "plantilla"}. Guardar no publica ni cambia
        el precio.
      </p>
      <ul className="mt-3 grid gap-3 lg:grid-cols-3">
        {drafts.map((draft) => (
          <li key={draft.channel}>
            <ContentCreatorDraftCard sku={facts.sku} draft={draft} enabled={enabled} />
          </li>
        ))}
      </ul>
    </>
  );
}