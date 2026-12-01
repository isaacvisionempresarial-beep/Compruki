import type { OnboardingProgress } from "@/server/agent-saas-guide-types";
import { saasGuideModelStep } from "@/server/agent-saas-guide-template-model-step";

export { saasGuideNextFocus } from "@/server/agent-saas-guide-template-next-focus";

export function buildSaasGuideSteps(progress: OnboardingProgress): string[] {
  const steps: string[] = [];
  if (progress.publishedProducts === 0) {
    steps.push("Publica al menos una ficha en Catálogo para que la tienda muestre productos.");
  } else {
    steps.push(
      `Ya hay ${progress.publishedProducts} ficha(s) publicada(s)` +
        (progress.availableProducts > 0
          ? ` · ${progress.availableProducts} disponibles.`
          : ". Revisa disponibilidad si quieres vender ya."),
    );
  }
  steps.push(
    progress.openOrders > 0
      ? `Hay ${progress.openOrders} pedido(s) abiertos: revísalos en Pedidos.`
      : "El flujo de pedidos está listo. Un pedido de prueba confirma captura y seguimiento.",
  );
  steps.push(
    progress.pendingApprovals > 0
      ? `Hay ${progress.pendingApprovals} pendiente(s) humano(s) en Centro de agentes. Aprobar o rechazar no cobra en la tienda.`
      : "No hay pendientes humanos abiertos. Los borradores de agentes siguen esperando tu revisión cuando salgan.",
  );
  steps.push(saasGuideModelStep(progress));
  steps.push("Sincronización externa sigue desconectada a propósito. Pedidos y checkout no dependen de ella.");
  return steps;
}
