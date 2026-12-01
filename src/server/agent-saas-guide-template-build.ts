import type { OnboardingProgress, SaasGuide } from "@/server/agent-saas-guide-types";
import { scoreLabel } from "@/server/agent-saas-guide-progress";
import {
  buildSaasGuideSteps,
  saasGuideNextFocus,
} from "@/server/agent-saas-guide-template-build-steps";

/** Plantilla local sin modelo. */
export function buildSaasGuideTemplate(progress: OnboardingProgress): SaasGuide {
  return {
    progress,
    scoreLabel: scoreLabel(progress),
    steps: buildSaasGuideSteps(progress),
    nextFocus: saasGuideNextFocus(progress),
    supportNote: [
      `Tienda: ${progress.tenantLabel}. Plan: ${progress.planLabel}.`,
      `Publicados ${progress.publishedProducts}, disponibles ${progress.availableProducts}, pedidos abiertos ${progress.openOrders}, pendientes ${progress.pendingApprovals}.`,
      "Necesito ayuda con la configuración del piloto. Nadie cobra en la tienda web.",
    ].join(" "),
    via: "plantilla",
    costEstimateCop: 0,
  };
}
