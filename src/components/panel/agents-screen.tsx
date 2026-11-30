"use client";

import Link from "next/link";
import { AgentBudgetPanel } from "@/components/panel/agent-budget-panel";
import { AgentsAnalystPanel } from "@/components/panel/agents-analyst-panel";
import { AgentsExplorerPanel } from "@/components/panel/agents-explorer-panel";
import { AgentsLaterRoles, AgentsLiteRoles } from "@/components/panel/agents-lite-roles";
import { AgentsRunsPanel } from "@/components/panel/agents-runs-panel";
import { agentIsOn, Stat, StatusChip } from "@/components/panel/agents-screen-shared";
import { CampaignDraftPanel } from "@/components/panel/campaign-draft-panel";
import { CentralRouterPanel } from "@/components/panel/central-router-panel";
import { ContentCreatorPanel } from "@/components/panel/content-creator-panel";
import { PendingApprovalsPanel } from "@/components/panel/pending-approvals-panel";
import { SaasGuidePanel } from "@/components/panel/saas-guide-panel";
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
  const p0 = view.roles.filter((role) => role.priority === "P0-IA");
  const ag05 = view.roles.find((role) => role.id === "AG-05");
  const ag06 = view.roles.find((role) => role.id === "AG-06");
  const ag07 = view.roles.find((role) => role.id === "AG-07");
  const ag08 = view.roles.find((role) => role.id === "AG-08");
  const ag09 = view.roles.find((role) => role.id === "AG-09");
  const ag10 = view.roles.find((role) => role.id === "AG-10");
  const ag11 = view.roles.find((role) => role.id === "AG-11");
  const budgetRoles = [
    ...p0,
    ...(ag05 ? [ag05] : []),
    ...(ag06 ? [ag06] : []),
    ...(ag07 ? [ag07] : []),
    ...(ag08 ? [ag08] : []),
    ...(ag09 ? [ag09] : []),
    ...(ag10 ? [ag10] : []),
    ...(ag11 ? [ag11] : []),
  ];
  const later = view.roles.filter(
    (role) =>
      role.priority !== "P0-IA" &&
      role.id !== "AG-05" &&
      role.id !== "AG-06" &&
      role.id !== "AG-07" &&
      role.id !== "AG-08" &&
      role.id !== "AG-09" &&
      role.id !== "AG-10" &&
      role.id !== "AG-11",
  );
  usePanelSectionHash(["pendientes-humanos", "publicidad", "saas", "corridas"]);
  const ag01 = agentIsOn(view, "AG-01");
  const ag02 = agentIsOn(view, "AG-02");
  const ag03 = agentIsOn(view, "AG-03");
  const ag04 = agentIsOn(view, "AG-04");
  const ag08On = agentIsOn(view, "AG-08");
  const ag10On = agentIsOn(view, "AG-10");

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Sistema</p>
      <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">Centro de agentes</h1>
      <p className="mt-1 max-w-2xl text-sm text-muted">{view.status.message}</p>
      <p className="mt-1 text-sm text-muted">
        Sesión: {roleLabel}.{" "}
        {canApproveCatalog
          ? "Puedes aprobar borradores y cambiar presupuesto."
          : "Puedes usar las herramientas y rechazar borradores. Aprobar y el presupuesto los guarda el propietario."}
      </p>

      <div className="elevate-1 mt-4 flex flex-wrap items-center gap-2 rounded-[14px] border border-line bg-card px-3 py-3">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Estado</span>
        <StatusChip label="OpenAI" ok={view.status.openaiConnected} />
        <StatusChip label="Dropi" ok={view.status.dropiConnected} />
        <StatusChip label="Checkout independiente" ok={view.status.checkoutIndependent} positive />
        <Link
          href="/panel/whatsapp"
          className="inline-flex h-7 items-center rounded-[8px] border border-line bg-canvas px-2 text-[11px] font-semibold text-ink hover:bg-subtle"
        >
          Bot WhatsApp (AG-11)
        </Link>
        <Link
          href="/panel/inbox"
          className="inline-flex h-7 items-center rounded-[8px] border border-line bg-canvas px-2 text-[11px] font-semibold text-ink hover:bg-subtle"
        >
          Inbox
        </Link>
      </div>

      {policyError ? (
        <p role="alert" className="mt-3 rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
          {policyError.agentId ? `${policyError.agentId}: ` : null}
          {policyError.message}
        </p>
      ) : null}

      <p className="mt-6 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cifras</p>

      <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3" aria-labelledby="resumen-tienda">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Local</p>
        <h2 id="resumen-tienda" className="mt-0.5 text-sm font-semibold">
          Resumen determinista de la tienda
        </h2>
        <p className="mt-1 text-sm text-muted">Cifras del catálogo y pedidos locales. No pasan por un modelo.</p>
        <dl className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="Publicados" value={view.storeSummary.publishedProducts} />
          <Stat label="Disponibles" value={view.storeSummary.availableProducts} />
          <Stat label="Pedidos abiertos" value={view.storeSummary.openOrders} />
          <Stat label="Pendiente confirmación" value={view.storeSummary.pendingConfirmation} />
        </dl>
        <nav aria-label="Vista" className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
          <Link
            href="/panel/catalogo"
            className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Ir al catálogo
          </Link>
          <Link
            href="/panel/pedidos"
            className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Ir a pedidos
          </Link>
          <Link
            href="/panel/conexiones"
            className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Ver conexiones
          </Link>
        </nav>
      </section>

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

      <p className="mt-6 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Historial</p>

      <AgentsRunsPanel recentRuns={view.recentRuns} />
    </div>
  );
}
