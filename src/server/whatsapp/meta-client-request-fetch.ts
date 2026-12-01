import type { MetaWaEnv } from "@/server/whatsapp/env";
import { MetaApiError, type MetaJson } from "@/server/whatsapp/meta-client-types";
import { formatMetaReject } from "@/server/whatsapp/meta-client-request-errors";

export const DEFAULT_TIMEOUT_MS = 12_000;

export async function metaFetchOnce(
  env: Pick<MetaWaEnv, "accessToken" | "graphVersion">,
  path: string,
  method: "GET" | "POST",
  payload: unknown | undefined,
  accessToken: string,
): Promise<{ response: Response; data: MetaJson } | { networkError: true }> {
  const form = payload instanceof URLSearchParams;
  try {
    const response = await fetch(`https://graph.facebook.com/${env.graphVersion}/${path}`, {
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
    const data = (await response.json().catch(() => ({}))) as MetaJson;
    return { response, data };
  } catch {
    return { networkError: true };
  }
}

export function throwMetaReject(response: Response, data: MetaJson): never {
  const status = response.status >= 400 && response.status < 500 ? 422 : 502;
  const metaCode = typeof data.error?.code === "number" ? data.error.code : null;
  throw new MetaApiError(status, formatMetaReject(data.error), metaCode);
}
