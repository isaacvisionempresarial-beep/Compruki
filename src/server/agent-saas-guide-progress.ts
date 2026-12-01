import { listProducts } from "@/server/catalog-store";
import { getAgentGatewayStatus } from "@/server/agent-gateway";
import { listPendingApprovals } from "@/server/agent-central";
import { listOrders } from "@/server/order-store";
import { openAIKeyConfigured } from "@/server/openai-client";
import type { OnboardingProgress } from "@/server/agent-saas-guide-types";

/** AG-10 · get_onboarding_progress + get_plan_limits (piloto). */
export async function getOnboardingProgress(tenantLabel = "Tienda piloto"): Promise<OnboardingProgress> {
  const [products, orders, status, pending] = await Promise.all([
    listProducts(), listOrders(), getAgentGatewayStatus(), listPendingApprovals(),
  ]);

  return {
    tenantLabel,
    publishedProducts: products.filter((product) => product.published).length,
    availableProducts: products.filter((product) => product.published && product.available).length,
    openOrders: orders.filter((order) => !["entregado", "cancelado", "devuelto"].includes(order.status)).length,
    pendingApprovals: pending.length,
    openaiConnected: status.openaiConnected, openaiKeyPresent: openAIKeyConfigured(),
    dropiConnected: false, planLabel: "Piloto local (sin cobro de suscripción)",
    planLimits: [
      "Una tienda activa por sesión.",
      "Checkout y pedidos no dependen de agentes ni de sincronización externa.",
      "Los agentes proponen borradores; un humano aprueba o envía.",
      "No hay compra automática de anuncios ni tickets reales todavía.",
    ],
  };
}

export function scoreLabel(progress: OnboardingProgress) {
  const signals = [progress.publishedProducts > 0, progress.availableProducts > 0];
  signals.push(progress.openOrders >= 0); // siempre cuenta: flujo de pedidos listo
  signals.push(progress.pendingApprovals === 0, progress.openaiKeyPresent);
  const done = signals.filter(Boolean).length;
  return `${done} de 5 señales listas`;
}