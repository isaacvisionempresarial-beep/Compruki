import { ContentCreatorFactsDrafts } from "@/components/panel/content-creator-facts-drafts";
import { ContentCreatorPanelNotice } from "@/components/panel/content-creator-panel-notice";
import type { ContentDraft, ProductFacts } from "@/server/agent-content";

export function ContentCreatorPanelBody({ selectedSku, facts, drafts, enabled }: { selectedSku: string; facts: ProductFacts | null; drafts: ContentDraft[]; enabled: boolean }) {
  if (!selectedSku) return <ContentCreatorPanelNotice>Elige un producto y genera borradores (OpenAI o plantilla).</ContentCreatorPanelNotice>;
  if (!facts) return <ContentCreatorPanelNotice alert>No encontré ese SKU en el catálogo local.</ContentCreatorPanelNotice>;
  return <ContentCreatorFactsDrafts facts={facts} drafts={drafts} enabled={enabled} />;
}
