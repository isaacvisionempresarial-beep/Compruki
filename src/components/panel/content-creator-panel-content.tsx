import { ContentCreatorPanelBody } from "@/components/panel/content-creator-panel-body";
import { ContentCreatorGenerateForm } from "@/components/panel/content-creator-panel-generate";
import { ContentCreatorSavedList } from "@/components/panel/content-creator-saved-list";
import type { ContentCreatorPanelProps } from "@/components/panel/content-creator-panel-props";

export function ContentCreatorPanelContent({ products, selectedSku, facts, drafts, saved, preserveQuery = "", preserveCategory = "", enabled = true }: ContentCreatorPanelProps) {
  return (
    <>
      <ContentCreatorGenerateForm products={products} selectedSku={selectedSku} preserveQuery={preserveQuery} preserveCategory={preserveCategory} enabled={enabled} />
      <ContentCreatorPanelBody selectedSku={selectedSku} facts={facts} drafts={drafts} enabled={enabled} />
      <ContentCreatorSavedList saved={saved} />
    </>
  );
}
