import type { MetaWaEnv } from "@/server/whatsapp/env";
import { MetaApiError, type MetaJson } from "@/server/whatsapp/meta-client-types";
import { metaFetchOnce, throwMetaReject } from "@/server/whatsapp/meta-client-request-fetch";

export { DEFAULT_TIMEOUT_MS } from "@/server/whatsapp/meta-client-request-fetch";

const sleepMs = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function metaRequest(env: Pick<MetaWaEnv, "accessToken" | "graphVersion">, path: string, method: "GET" | "POST", payload?: unknown, accessToken = env.accessToken): Promise<MetaJson> {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const result = await metaFetchOnce(env, path, method, payload, accessToken), retry = attempt < 2 && ("networkError" in result || [429, 500, 502, 503].includes(result.response.status));
    if (retry) { await sleepMs(400 * (attempt + 1)); continue; }
    if ("networkError" in result) throw new MetaApiError(502, "No fue posible conectar con Meta. Intenta de nuevo.");
    if (!result.response.ok) throwMetaReject(result.response, result.data); return result.data;
  }
  throw new MetaApiError(502, "Meta rechazó la solicitud. Revisa token e IDs.");
}
