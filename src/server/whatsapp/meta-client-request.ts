import type { MetaWaEnv } from "@/server/whatsapp/env";
import { MetaApiError, type MetaJson } from "@/server/whatsapp/meta-client-types";
import { formatMetaReject } from "@/server/whatsapp/meta-client-request-errors";

export const DEFAULT_TIMEOUT_MS = 12_000;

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
  const form = payload instanceof URLSearchParams;
  let lastNetworkError = false;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    let response: Response;
    try {
      response = await fetch(`https://graph.facebook.com/${env.graphVersion}/${path}`, {
        method,
        headers: {
          Authorization: `Bearer ${accessToken}`,
          ...(payload
            ? { "Content-Type": form ? "application/x-www-form-urlencoded" : "application/json" }
            : {}),
        },
        body: payload ? (form ? payload : JSON.stringify(payload)) : undefined,
        signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
      });
    } catch {
      lastNetworkError = true;
      if (attempt < 2) {
        await sleepMs(400 * (attempt + 1));
        continue;
      }
      throw new MetaApiError(502, "No fue posible conectar con Meta. Intenta de nuevo.");
    }

    const data = (await response.json().catch(() => ({}))) as MetaJson;
    if ([429, 500, 502, 503].includes(response.status) && attempt < 2) {
      await sleepMs(400 * (attempt + 1));
      continue;
    }
    if (!response.ok) {
      const status = response.status >= 400 && response.status < 500 ? 422 : 502;
      const metaCode = typeof data.error?.code === "number" ? data.error.code : null;
      throw new MetaApiError(status, formatMetaReject(data.error), metaCode);
    }
    return data;
  }
  throw new MetaApiError(
    502,
    lastNetworkError
      ? "No fue posible conectar con Meta. Intenta de nuevo."
      : "Meta rechazó la solicitud. Revisa token e IDs.",
  );
}
