import { ContentCreatorDraftCard } from "@/components/panel/content-creator-draft-card";
import { ContentCreatorFactsCard } from "@/components/panel/content-creator-facts-card";
import type { ContentDraft, ProductFacts } from "@/server/agent-content";

export function ContentCreatorFactsDrafts({ facts, drafts, enabled }: { facts: ProductFacts; drafts: ContentDraft[]; enabled: boolean }) {
  return (
    <>
      <ContentCreatorFactsCard facts={facts} />
      <p className="mt-3 text-sm text-muted">Vista previa · fuente {drafts[0]?.source === "openai" ? "OpenAI" : "plantilla"}. Guardar no publica ni cambia el precio.</p>
      <ul className="mt-3 grid gap-3 lg:grid-cols-3">
        {drafts.map((draft) => (
          <li key={draft.channel}><ContentCreatorDraftCard sku={facts.sku} draft={draft} enabled={enabled} /></li>
        ))}
      </ul>
    </>
  );
}
