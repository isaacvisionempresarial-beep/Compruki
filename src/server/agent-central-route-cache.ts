import type { CentralRouteResult } from "@/server/agent-central-types";

const routePreviewByIntent = new Map<string, CentralRouteResult>();

/** Evita volver a llamar al modelo al recargar `?intent=` tras Enrutar. */
export function rememberCentralRoute(result: CentralRouteResult) {
  const key = result.intent.trim().toLocaleLowerCase("es");
  if (key && key !== "(resumen general)") routePreviewByIntent.set(key, result);
}

export function getRememberedCentralRoute(rawIntent: string): CentralRouteResult | null {
  const key = rawIntent.trim().toLocaleLowerCase("es");
  return key ? (routePreviewByIntent.get(key) ?? null) : null;
}

/** Solo tests. */
export function clearCentralRoutePreviewCache() { routePreviewByIntent.clear(); }
