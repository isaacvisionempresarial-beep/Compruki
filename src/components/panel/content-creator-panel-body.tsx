import { ContentCreatorFactsDrafts } from "@/components/panel/content-creator-facts-drafts";
import type { ContentDraft, ProductFacts } from "@/server/agent-content";

export function ContentCreatorPanelBody({
  selectedSku,
  facts,
  drafts,
  enabled,
}: {
  selectedSku: string;
  facts: ProductFacts | null;
  drafts: ContentDraft[];
  enabled: boolean;
}) {
  if (!selectedSku) {
    return (
      <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
        <p className="mt-0.5 text-sm text-muted">Elige un producto y genera borradores (OpenAI o plantilla).</p>
      </div>
    );
  }
  if (!facts) {
    return (
      <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3" role="alert">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
        <p className="mt-0.5 text-sm font-medium text-danger">No encontré ese SKU en el catálogo local.</p>
      </div>
    );
  }
  return <ContentCreatorFactsDrafts facts={facts} drafts={drafts} enabled={enabled} />;
}
