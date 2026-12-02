import { listProducts } from "@/server/catalog-store";
import { getAgentGatewayStatus } from "@/server/agent-gateway";
import { listPendingApprovals } from "@/server/agent-central";
import { listOrders } from "@/server/order-store";
import type { OnboardingProgress } from "@/server/agent-saas-guide-types";
import { buildOnboardingProgress } from "@/server/agent-saas-guide-progress-build";
export { scoreLabel } from "@/server/agent-saas-guide-score";
/** AG-10 · get_onboarding_progress + get_plan_limits (piloto). */
export async function getOnboardingProgress(tenantLabel = "Tienda piloto"): Promise<OnboardingProgress> {
  const [products, orders, status, pending] = await Promise.all([listProducts(), listOrders(), getAgentGatewayStatus(), listPendingApprovals()]);
  return buildOnboardingProgress(tenantLabel, products, orders, status, pending.length);
}
