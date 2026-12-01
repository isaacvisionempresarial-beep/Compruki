/** Helpers de cliente para Web Push del panel. */

export function urlBase64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(base64);
  const output = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i += 1) {
    output[i] = raw.charCodeAt(i);
  }
  return output;
}

export function panelPushSupported() {
  return (
    typeof window !== "undefined" &&
    "serviceWorker" in navigator &&
    "PushManager" in window &&
    "Notification" in window
  );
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
