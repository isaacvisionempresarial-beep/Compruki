import { AgentsExplorerPanel } from "@/components/panel/agents-explorer-panel";
import type { AgentsScreenAgentsStackDiscoveryProps } from "@/components/panel/agents-screen-agents-stack-discovery-props";
import { CampaignDraftPanel } from "@/components/panel/campaign-draft-panel";
import { ContentCreatorPanel } from "@/components/panel/content-creator-panel";
import { SaasGuidePanel } from "@/components/panel/saas-guide-panel";

export function AgentsScreenAgentsStackDiscoveryBody(props: AgentsScreenAgentsStackDiscoveryProps) {
  const { explorer, creator, campaign, saasGuide, ag02, ag03, ag08On, ag10On, canApproveCatalog } = props;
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