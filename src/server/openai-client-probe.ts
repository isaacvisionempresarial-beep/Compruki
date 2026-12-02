import type { OpenAIProbeResult } from "@/server/openai-client-types";
import { runOpenAIProbe } from "@/server/openai-client-probe-run";

const PROBE_CACHE_MS = 60_000;
let probeCache: { at: number; result: OpenAIProbeResult } | null = null;

/** Prueba mínima de API (lista de modelos). Sin prompts ni datos de tienda/clientes. Cache ~60s para no golpear la API en cada refresh del panel. */
export async function probeOpenAI(options?: { force?: boolean }): Promise<OpenAIProbeResult> {
  if (!options?.force && probeCache && Date.now() - probeCache.at < PROBE_CACHE_MS) return probeCache.result;
  const result = await runOpenAIProbe();
  probeCache = { at: Date.now(), result };
  return result;
}

/** Solo tests: limpia la cache del probe. */
export function clearOpenAIProbeCache() { probeCache = null; }
