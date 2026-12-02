import type { CatalogProduct } from "@/lib/catalog";
import type { StoreOrder } from "@/lib/store-order";
import { openAIKeyConfigured } from "@/server/openai-client";
import type { OnboardingProgress } from "@/server/agent-saas-guide-types";
const PLAN_LIMITS = ["Una tienda activa por sesión.", "Checkout y pedidos no dependen de agentes ni de sincronización externa.", "Los agentes proponen borradores; un humano aprueba o envía.", "No hay compra automática de anuncios ni tickets reales todavía."];
export function buildOnboardingProgress(tenantLabel: string, products: CatalogProduct[], orders: StoreOrder[], status: { openaiConnected: boolean }, pendingApprovals: number): OnboardingProgress {
  return {
    tenantLabel, publishedProducts: products.filter((product) => product.published).length, availableProducts: products.filter((product) => product.published && product.available).length,
    openOrders: orders.filter((order) => !["entregado", "cancelado", "devuelto"].includes(order.status)).length, pendingApprovals,
    openaiConnected: status.openaiConnected, openaiKeyPresent: openAIKeyConfigured(), dropiConnected: false, planLabel: "Piloto local (sin cobro de suscripción)", planLimits: PLAN_LIMITS,
  };
}
