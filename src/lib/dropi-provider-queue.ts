import type { DropiQueueSnapshot } from "@/lib/dropi-provider-types";
export function emptyDropiQueue(detail: string): DropiQueueSnapshot {
  return {
    connection: { tableReady: false, status: "sin_autorizacion", passwordStored: false, tokenStored: false, appRegistered: false, detail },
    jobs: [],
  };
}
export function officialDropiHost(value: string) {
  try {
    const url = new URL(value), host = url.host.toLowerCase();
    return url.protocol === "https:" && (host === "dropi.co" || host.endsWith(".dropi.co")) ? host : null;
  } catch { return null; }
}
