import type { CampaignDraft } from "@/server/agent-campaign-draft";
import type { ContentDraft, ProductFacts, SavedContentDraft } from "@/server/agent-content";
import type { ExplorerShortlist } from "@/server/agent-explorer";
import type { AgentCenterView } from "@/server/agent-gateway";
import type { SaasGuide } from "@/server/agent-saas-guide";
import type { AnalystReading, AnalystToolkit } from "@/server/agent-tools";

export type AgentsScreenAgentsStackProps = {
  view: AgentCenterView;
  analyst: AnalystToolkit;
  analystReading?: AnalystReading | null;
  marginSku?: string;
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
  saasGuide?: SaasGuide | null;
  canApproveCatalog?: boolean;
};
