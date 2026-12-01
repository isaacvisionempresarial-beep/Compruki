import type { DropiQueueSnapshot } from "@/lib/dropi-provider-types";

export function emptyDropiQueue(detail: string): DropiQueueSnapshot {
  return {
    connection: {
      tableReady: false,
      status: "sin_autorizacion",
      passwordStored: false,
      tokenStored: false,
      appRegistered: false,
      detail,
    },
    jobs: [],
  };
}

export function officialDropiHost(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return null;
    const host = url.host.toLowerCase();
    if (host !== "dropi.co" && !host.endsWith(".dropi.co")) return null;
    return host;
  } catch {
    return null;
  }
}
