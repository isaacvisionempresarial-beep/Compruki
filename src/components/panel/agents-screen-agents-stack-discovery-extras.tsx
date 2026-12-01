import { CampaignDraftPanel } from "@/components/panel/campaign-draft-panel";
import type { AgentsScreenAgentsStackDiscoveryProps } from "@/components/panel/agents-screen-agents-stack-discovery-props";
import { SaasGuidePanel } from "@/components/panel/saas-guide-panel";

export function AgentsScreenAgentsStackDiscoveryExtras({ explorer, creator, campaign, saasGuide, ag08On, ag10On, canApproveCatalog }: AgentsScreenAgentsStackDiscoveryProps) {
  const keep = { preserveQuery: explorer.query, preserveCategory: explorer.category, preserveContentSku: creator.selectedSku };
  return (
    <>
      <CampaignDraftPanel products={campaign.products} selectedSku={campaign.selectedSku} draft={campaign.draft} {...keep} enabled={ag08On} canTurnOn={canApproveCatalog} />
      <SaasGuidePanel guide={saasGuide} {...keep} preserveCampaignSku={campaign.selectedSku} enabled={ag10On} canTurnOn={canApproveCatalog} />
    </>
  );
}
