import { AGENT_ROLES } from "@/lib/agents/roles";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { listPendingApprovals } from "@/server/agent-central";
import { listProducts } from "@/server/catalog-store";
import { listOrders } from "@/server/order-store";
import { probeFollowupsTable } from "@/server/followups";
import { probeProductQuestionsTable } from "@/server/product-questions";
import { getPilotTenantId } from "@/server/tenant";
import type { AgentCenterView, AgentConfigRow } from "@/server/agent-gateway-types";
import { getAgentGatewayStatus } from "@/server/agent-gateway-status";
import { loadMonthSpend, loadRecentRuns } from "@/server/agent-gateway-spend";

export async function getAgentCenterView(): Promise<AgentCenterView> {
  const configs = await loadAgentConfigs();
  const configById = new Map(configs.map((row) => [row.agentId, row]));

  const [status, products, orders, recentRuns, monthSpend, pendingApprovals, productQuestionsReady, followupsReady] =
    await Promise.all([
      getAgentGatewayStatus(),
      listProducts(),
      listOrders(),
      loadRecentRuns(),
      loadMonthSpend(),
      listPendingApprovals(),
      probeProductQuestionsTable(),
      probeFollowupsTable(),
    ]);

  return {
    status,
    roles: AGENT_ROLES.map((role) => ({
      ...role,
      config: configById.get(role.id) ?? null,
    })),
    storeSummary: {
      publishedProducts: products.filter((product) => product.published).length,
      availableProducts: products.filter((product) => product.published && product.available).length,
      openOrders: orders.filter((order) => !["entregado", "cancelado", "devuelto"].includes(order.status)).length,
      pendingConfirmation: orders.filter((order) => order.status === "pendiente_confirmacion").length,
    },
    monthSpend,
    pendingApprovals,
    productQuestionsReady,
    followupsReady,
    recentRuns,
  };
}

async function loadAgentConfigs(): Promise<AgentConfigRow[]> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("agent_configs")
      .select("agent_id, enabled, monthly_budget_cop, notes")
      .eq("tenant_id", tenantId);

    if (error) {
      // Tabla aún no creada: el UI sigue con roles de diseño.
      return [];
    }

    return (data ?? []).map((row) => ({
      agentId: String(row.agent_id),
      enabled: row.enabled === true,
      monthlyBudgetCop: Number(row.monthly_budget_cop) || 0,
      notes: typeof row.notes === "string" ? row.notes : "",
    }));
  } catch {
    return [];
  }
}