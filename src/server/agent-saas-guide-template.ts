import type { OnboardingProgress, SaasGuide } from "@/server/agent-saas-guide-types";
import { scoreLabel } from "@/server/agent-saas-guide-progress";

function scrub(text: string) {
  return text
    .replace(/\bDropi\b/gi, "sincronización")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Plantilla local sin modelo. */
export function buildSaasGuideTemplate(progress: OnboardingProgress): SaasGuide {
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
  if (progress.pendingApprovals > 0) {
    steps.push(
      `Hay ${progress.pendingApprovals} pendiente(s) humano(s) en Centro de agentes. Aprobar o rechazar no cobra en la tienda.`,
    );
  } else {
    steps.push("No hay pendientes humanos abiertos. Los borradores de agentes siguen esperando tu revisión cuando salgan.");
  }
  if (!progress.openaiKeyPresent) {
    steps.push("Sin clave de modelo: los agentes usan plantilla/cifras locales. Configurarla es opcional para el piloto.");
  } else if (!progress.openaiConnected) {
    steps.push("Hay clave de modelo pero la prueba no confirmó. Los agentes caerán a plantilla hasta que responda.");
  } else {
    steps.push("La prueba de modelo respondió. Los borradores pueden usar OpenAI con costo estimado en corridas.");
  }
  steps.push(
    "Sincronización externa sigue desconectada a propósito. Pedidos y checkout no dependen de ella.",
  );

  const nextFocus =
    progress.publishedProducts === 0
      ? "Empieza por publicar una ficha en Catálogo."
      : progress.pendingApprovals > 0
        ? "Atiende los pendientes humanos en Centro de agentes."
        : "Revisa Pedidos o genera un borrador de agente; nada de eso cobra solo.";

  return {
    progress,
    scoreLabel: scoreLabel(progress),
    steps,
    nextFocus,
    supportNote: [
      `Tienda: ${progress.tenantLabel}. Plan: ${progress.planLabel}.`,
      `Publicados ${progress.publishedProducts}, disponibles ${progress.availableProducts}, pedidos abiertos ${progress.openOrders}, pendientes ${progress.pendingApprovals}.`,
      "Necesito ayuda con la configuración del piloto. Nadie cobra en la tienda web.",
    ].join(" "),
    via: "plantilla",
    costEstimateCop: 0,
  };
}

/** Interpreta JSON de guía AG-10. */
export function parseOpenAISaasGuide(
  raw: string,
  progress: OnboardingProgress,
): { steps: string[]; nextFocus: string; supportNote: string } | null {
  try {
    const data = JSON.parse(raw) as {
      steps?: unknown;
      nextFocus?: unknown;
      supportNote?: unknown;
    };
    const steps = Array.isArray(data.steps)
      ? data.steps
          .map((item) => (typeof item === "string" ? scrub(item).slice(0, 220) : ""))
          .filter(Boolean)
          .slice(0, 6)
      : [];
    const nextFocus = typeof data.nextFocus === "string" ? scrub(data.nextFocus).slice(0, 200) : "";
    const supportNote = typeof data.supportNote === "string" ? scrub(data.supportNote).slice(0, 400) : "";
    if (steps.length < 2 || nextFocus.length < 12) return null;
    return {
      steps,
      nextFocus,
      supportNote:
        supportNote.length >= 20
          ? supportNote
          : `Tienda ${progress.tenantLabel}: necesito ayuda con la configuración del piloto. Nadie cobra en la tienda web.`,
    };
  } catch {
    return null;
  }
}