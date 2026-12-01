import { AgentsExplorerPanel } from "@/components/panel/agents-explorer-panel";
import { CampaignDraftPanel } from "@/components/panel/campaign-draft-panel";
import { ContentCreatorPanel } from "@/components/panel/content-creator-panel";
import { SaasGuidePanel } from "@/components/panel/saas-guide-panel";
import type { CampaignDraft } from "@/server/agent-campaign-draft";
import type { ContentDraft, ProductFacts, SavedContentDraft } from "@/server/agent-content";
import type { ExplorerShortlist } from "@/server/agent-explorer";
import type { SaasGuide } from "@/server/agent-saas-guide";

export function AgentsScreenAgentsStackDiscovery({
  explorer,
  creator,
  campaign,
  saasGuide,
  ag02,
  ag03,
  ag08On,
  ag10On,
  canApproveCatalog,
}: {
  explorer: ExplorerShortlist;
  creator: {
    products: Array<{ sku: string; title: string }>;
    selectedSku: string;
    facts: ProductFacts | null;
    drafts: ContentDraft[];
    saved: SavedContentDraft[];
  };
  campaign: {
    products: Array<{ sku: string; title: string }>;
    selectedSku: string;
    draft: CampaignDraft | null;
  };
  saasGuide: SaasGuide | null;
  ag02: boolean;
  ag03: boolean;
  ag08On: boolean;
  ag10On: boolean;
  canApproveCatalog: boolean;
}) {
  return (
    <>
      <AgentsExplorerPanel
        explorer={explorer}
        creatorSku={creator.selectedSku}
        enabled={ag02}
        canApproveCatalog={canApproveCatalog}
      />

      <ContentCreatorPanel
        products={creator.products}
        selectedSku={creator.selectedSku}
        facts={creator.facts}
        drafts={creator.drafts}
        saved={creator.saved}
        preserveQuery={explorer.query}
        preserveCategory={explorer.category}
        enabled={ag03}
        canTurnOn={canApproveCatalog}
      />

      <CampaignDraftPanel
        products={campaign.products}
        selectedSku={campaign.selectedSku}
        draft={campaign.draft}
        preserveQuery={explorer.query}
        preserveCategory={explorer.category}
        preserveContentSku={creator.selectedSku}
        enabled={ag08On}
        canTurnOn={canApproveCatalog}
      />

      <SaasGuidePanel
        guide={saasGuide}
        preserveQuery={explorer.query}
        preserveCategory={explorer.category}
        preserveContentSku={creator.selectedSku}
        preserveCampaignSku={campaign.selectedSku}
        enabled={ag10On}
        canTurnOn={canApproveCatalog}
      />
    </>
  );
}