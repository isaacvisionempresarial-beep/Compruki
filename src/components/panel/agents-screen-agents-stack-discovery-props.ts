import type { CampaignDraft } from "@/server/agent-campaign-draft";
import type { ContentDraft, ProductFacts, SavedContentDraft } from "@/server/agent-content";
import type { ExplorerShortlist } from "@/server/agent-explorer";
import type { SaasGuide } from "@/server/agent-saas-guide";

export type AgentsScreenAgentsStackDiscoveryProps = {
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
};
