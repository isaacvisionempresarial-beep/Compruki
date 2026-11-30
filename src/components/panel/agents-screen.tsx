"use client";

import { AgentsRunsPanel } from "@/components/panel/agents-runs-panel";
import { AgentsScreenAgentsStack } from "@/components/panel/agents-screen-agents-stack";
import { AgentsScreenHeader } from "@/components/panel/agents-screen-header";
import { AgentsScreenStoreSummary } from "@/components/panel/agents-screen-store-summary";
import { agentIsOn } from "@/components/panel/agents-screen-shared";
import { CentralRouterPanel } from "@/components/panel/central-router-panel";
import { PendingApprovalsPanel } from "@/components/panel/pending-approvals-panel";
import { usePanelSectionHash } from "@/lib/use-panel-section-hash";
import type { CampaignDraft } from "@/server/agent-campaign-draft";
import type { CentralRouteResult } from "@/server/agent-central";
import type { ContentDraft, ProductFacts, SavedContentDraft } from "@/server/agent-content";
import type { ExplorerShortlist } from "@/server/agent-explorer";
import type { AgentCenterView } from "@/server/agent-gateway";
import type { SaasGuide } from "@/server/agent-saas-guide";
import type { AnalystReading, AnalystToolkit } from "@/server/agent-tools";

export function AgentsScreen({
  view,
  analyst,
  analystReading = null,
  marginSku = "",
  explorer,
  creator,
  campaign,
  saasGuide = null,
  central,
  policyError = null,
  canApproveCatalog = false,
  roleLabel = "Operador",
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
  central: { route: CentralRouteResult | null; defaultIntent: string };
  policyError?: { agentId: string | null; message: string } | null;
  canApproveCatalog?: boolean;
  roleLabel?: string;
}) {
  usePanelSectionHash(["pendientes-humanos", "publicidad", "saas", "corridas"]);
  const ag01 = agentIsOn(view, "AG-01");

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <AgentsScreenHeader
        status={view.status}
        roleLabel={roleLabel}
        canApproveCatalog={canApproveCatalog}
        policyError={policyError}
      />

      <AgentsScreenStoreSummary storeSummary={view.storeSummary} />

      <p className="mt-6 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Atención</p>

      <PendingApprovalsPanel
        items={view.pendingApprovals}
        canApproveCatalog={canApproveCatalog}
        productQuestionsReady={view.productQuestionsReady}
        followupsReady={view.followupsReady}
      />

      <CentralRouterPanel
        route={central.route}
        defaultIntent={central.defaultIntent}
        enabled={ag01}
        canTurnOn={canApproveCatalog}
      />

      <AgentsScreenAgentsStack
        view={view}
        analyst={analyst}
        analystReading={analystReading}
        marginSku={marginSku}
        explorer={explorer}
        creator={creator}
        campaign={campaign}
        saasGuide={saasGuide}
        canApproveCatalog={canApproveCatalog}
      />

      <p className="mt-6 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Historial</p>

      <AgentsRunsPanel recentRuns={view.recentRuns} />
    </div>
  );
}