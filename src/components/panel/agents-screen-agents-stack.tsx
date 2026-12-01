import { AgentBudgetPanel } from "@/components/panel/agent-budget-panel";
import { AgentsAnalystPanel } from "@/components/panel/agents-analyst-panel";
import { AgentsExplorerPanel } from "@/components/panel/agents-explorer-panel";
import { AgentsLaterRoles, AgentsLiteRoles } from "@/components/panel/agents-lite-roles";
import { resolveAgentsStackRoles } from "@/components/panel/agents-screen-agents-stack-roles";
import { CampaignDraftPanel } from "@/components/panel/campaign-draft-panel";
import { ContentCreatorPanel } from "@/components/panel/content-creator-panel";
import { SaasGuidePanel } from "@/components/panel/saas-guide-panel";
import type { CampaignDraft } from "@/server/agent-campaign-draft";
import type { ContentDraft, ProductFacts, SavedContentDraft } from "@/server/agent-content";
import type { ExplorerShortlist } from "@/server/agent-explorer";
import type { AgentCenterView } from "@/server/agent-gateway";
import type { SaasGuide } from "@/server/agent-saas-guide";
import type { AnalystReading, AnalystToolkit } from "@/server/agent-tools";

export function AgentsScreenAgentsStack({
  view,
  analyst,
  analystReading = null,
  marginSku = "",
  explorer,
  creator,
  campaign,
  saasGuide = null,
  canApproveCatalog = false,
}: {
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
}) {
  const {
    budgetRoles,
    later,
    ag05,
    ag06,
    ag07,
    ag08,
    ag09,
    ag10,
    ag11,
    ag02,
    ag03,
    ag04,
    ag08On,
    ag10On,
  } = resolveAgentsStackRoles(view);

  return (
    <>
      <p className="mt-6 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Agentes</p>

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

      <AgentsAnalystPanel
        analyst={analyst}
        analystReading={analystReading}
        marginSku={marginSku}
        explorerQuery={explorer.query}
        explorerCategory={explorer.category}
        creatorSku={creator.selectedSku}
        enabled={ag04}
        canApproveCatalog={canApproveCatalog}
      />

      <AgentBudgetPanel
        roles={budgetRoles.map((role) => ({
          id: role.id,
          name: role.name,
          job: role.job,
          config: role.config,
        }))}
        monthSpend={view.monthSpend}
        canEdit={canApproveCatalog}
      />

      <AgentsLiteRoles
        ag05={ag05}
        ag06={ag06}
        ag07={ag07}
        ag08={ag08}
        ag09={ag09}
        ag10={ag10}
        ag11={ag11}
      />

      <AgentsLaterRoles later={later} />
    </>
  );
}