"use client";

import { ContentCreatorPanelBody } from "@/components/panel/content-creator-panel-body";
import { ContentCreatorGenerateForm } from "@/components/panel/content-creator-panel-generate";
import { ContentCreatorPanelHeader } from "@/components/panel/content-creator-panel-header";
import { ContentCreatorSavedList } from "@/components/panel/content-creator-saved-list";
import type { ContentDraft, ProductFacts, SavedContentDraft } from "@/server/agent-content";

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
      <ContentCreatorPanelHeader canTurnOn={canTurnOn} enabled={enabled} />

      <ContentCreatorGenerateForm
        products={products}
        selectedSku={selectedSku}
        preserveQuery={preserveQuery}
        preserveCategory={preserveCategory}
        enabled={enabled}
      />

      <ContentCreatorPanelBody
        selectedSku={selectedSku}
        facts={facts}
        drafts={drafts}
        enabled={enabled}
      />

      <ContentCreatorSavedList saved={saved} />
    </section>
  );
}
