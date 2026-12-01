import type { OnboardingProgress } from "@/server/agent-saas-guide";

export const saasGuideTestProgress: OnboardingProgress = {
  tenantLabel: "Tienda piloto",
  publishedProducts: 2,
  availableProducts: 1,
  openOrders: 3,
  pendingApprovals: 1,
  openaiConnected: true,
  openaiKeyPresent: true,
  dropiConnected: false,
  planLabel: "Piloto local (sin cobro de suscripción)",
  planLimits: ["Una tienda activa por sesión."],
};
