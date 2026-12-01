import type { ContentDraft, ProductFacts, SavedContentDraft } from "@/server/agent-content";

export type ContentCreatorPanelProps = {
  products: Array<{ sku: string; title: string }>;
  selectedSku: string;
  facts: ProductFacts | null;
  drafts: ContentDraft[];
  saved: SavedContentDraft[];
  preserveQuery?: string;
  preserveCategory?: string;
  enabled?: boolean;
  canTurnOn?: boolean;
};
