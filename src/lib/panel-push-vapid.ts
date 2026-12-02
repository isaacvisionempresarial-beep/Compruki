export async function fetchVapidPublicKey(): Promise<string | null> {
  const res = await fetch("/api/push/vapid", { credentials: "same-origin" });
  if (!res.ok) return null;
  const data = (await res.json()) as { publicKey?: string };
  return data.publicKey?.trim() || null;
}
