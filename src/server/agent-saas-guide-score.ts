import type { OnboardingProgress } from "@/server/agent-saas-guide-types";

export function scoreLabel(progress: OnboardingProgress) {
  // openOrders >= 0 siempre cuenta: flujo de pedidos listo
  const signals = [progress.publishedProducts > 0, progress.availableProducts > 0, progress.openOrders >= 0, progress.pendingApprovals === 0, progress.openaiKeyPresent];
  return `${signals.filter(Boolean).length} de 5 señales listas`;
}
