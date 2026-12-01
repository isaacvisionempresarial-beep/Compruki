import type { OnboardingProgress } from "@/server/agent-saas-guide-types";

export function saasGuideNextFocus(progress: OnboardingProgress): string {
  if (progress.publishedProducts === 0) return "Empieza por publicar una ficha en Catálogo.";
  if (progress.pendingApprovals > 0) return "Atiende los pendientes humanos en Centro de agentes.";
  return "Revisa Pedidos o genera un borrador de agente; nada de eso cobra solo.";
}
