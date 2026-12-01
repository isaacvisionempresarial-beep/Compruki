import type { OnboardingProgress } from "@/server/agent-saas-guide-types";

function scrub(text: string) {
  return text
    .replace(/\bDropi\b/gi, "sincronización")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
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
