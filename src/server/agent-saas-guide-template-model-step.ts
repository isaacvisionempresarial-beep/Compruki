import type { OnboardingProgress } from "@/server/agent-saas-guide-types";

export function saasGuideModelStep(progress: OnboardingProgress): string {
  if (!progress.openaiKeyPresent) {
    return "Sin clave de modelo: los agentes usan plantilla/cifras locales. Configurarla es opcional para el piloto.";
  }
  if (!progress.openaiConnected) {
    return "Hay clave de modelo pero la prueba no confirmó. Los agentes caerán a plantilla hasta que responda.";
  }
  return "La prueba de modelo respondió. Los borradores pueden usar OpenAI con costo estimado en corridas.";
}
