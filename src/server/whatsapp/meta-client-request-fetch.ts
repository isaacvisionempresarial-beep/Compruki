import type { MetaWaEnv } from "@/server/whatsapp/env";
import type { MetaJson } from "@/server/whatsapp/meta-client-types";
export { throwMetaReject } from "@/server/whatsapp/meta-client-request-reject";
export const DEFAULT_TIMEOUT_MS = 12_000;
export async function metaFetchOnce(env: Pick<MetaWaEnv, "accessToken" | "graphVersion">, path: string, method: "GET" | "POST", payload: unknown | undefined, accessToken: string): Promise<{ response: Response; data: MetaJson } | { networkError: true }> {
  const form = payload instanceof URLSearchParams;
  try {
    const response = await fetch(`https://graph.facebook.com/${env.graphVersion}/${path}`, {
      method, headers: { Authorization: `Bearer ${accessToken}`, ...(payload ? { "Content-Type": form ? "application/x-www-form-urlencoded" : "application/json" } : {}) },
      body: payload ? (form ? payload : JSON.stringify(payload)) : undefined, signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
    });
    return { response, data: (await response.json().catch(() => ({}))) as MetaJson };
  } catch { return { networkError: true }; }
}
