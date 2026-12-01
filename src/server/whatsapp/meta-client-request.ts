import type { MetaWaEnv } from "@/server/whatsapp/env";
import { MetaApiError, type MetaJson } from "@/server/whatsapp/meta-client-types";
import {
  DEFAULT_TIMEOUT_MS,
  metaFetchOnce,
  throwMetaReject,
} from "@/server/whatsapp/meta-client-request-fetch";

export { DEFAULT_TIMEOUT_MS };

async function sleepMs(ms: number) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export async function metaRequest(
  env: Pick<MetaWaEnv, "accessToken" | "graphVersion">,
  path: string,
  method: "GET" | "POST",
  payload?: unknown,
  accessToken = env.accessToken,
): Promise<MetaJson> {
  let lastNetworkError = false;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const result = await metaFetchOnce(env, path, method, payload, accessToken);
    if ("networkError" in result) {
      lastNetworkError = true;
      if (attempt < 2) {
        await sleepMs(400 * (attempt + 1));
        continue;
      }
      throw new MetaApiError(502, "No fue posible conectar con Meta. Intenta de nuevo.");
    }
    const { response, data } = result;
    if ([429, 500, 502, 503].includes(response.status) && attempt < 2) {
      await sleepMs(400 * (attempt + 1));
      continue;
    }
    if (!response.ok) throwMetaReject(response, data);
    return data;
  }
  throw new MetaApiError(
    502,
    lastNetworkError
      ? "No fue posible conectar con Meta. Intenta de nuevo."
      : "Meta rechazó la solicitud. Revisa token e IDs.",
  );
}
