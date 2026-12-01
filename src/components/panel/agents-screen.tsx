"use client";

import { AgentsRunsPanel } from "@/components/panel/agents-runs-panel";
import { AgentsScreenAgentsStack } from "@/components/panel/agents-screen-agents-stack";
import { AgentsScreenAttention } from "@/components/panel/agents-screen-attention";
import { AgentsScreenHeader } from "@/components/panel/agents-screen-header";
import { AgentsScreenStoreSummary } from "@/components/panel/agents-screen-store-summary";
import { agentIsOn } from "@/components/panel/agents-screen-shared";
import type { AgentsScreenProps } from "@/components/panel/agents-screen-types";
import { usePanelSectionHash } from "@/lib/use-panel-section-hash";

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
}: AgentsScreenProps) {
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

      <AgentsScreenAttention
        view={view}
        central={central}
        ag01={ag01}
        canApproveCatalog={canApproveCatalog}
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
