/** Helpers de cliente para Web Push del panel. */

export { urlBase64ToUint8Array } from "@/lib/panel-push-base64";

export function panelPushSupported() {
  return typeof window !== "undefined" && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
}

export async function fetchVapidPublicKey(): Promise<string | null> {
  const res = await fetch("/api/push/vapid", { credentials: "same-origin" });
  if (!res.ok) return null;
  const data = (await res.json()) as { publicKey?: string };
  return data.publicKey?.trim() || null;
}

export async function panelPushIsSubscribed(): Promise<boolean> {
  if (!panelPushSupported()) return false;
  try {
    const res = await fetch("/api/push/subscribe", { credentials: "same-origin" });
    if (!res.ok) return false;
    const data = (await res.json()) as { subscribed?: boolean };
    return Boolean(data.subscribed);
  } catch {
    return false;
  }
}
