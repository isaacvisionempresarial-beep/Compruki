import { officialDropiHost } from "@/lib/dropi-provider";

export async function fetchOfficialJson(target: string): Promise<unknown | "timeout" | "redirect" | "offhost" | null> {
  if (!officialDropiHost(target)) return "offhost";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(target, {
      method: "GET",
      redirect: "manual",
      cache: "no-store",
      signal: controller.signal,
      headers: { accept: "application/json" },
    });
    if (response.status >= 300 && response.status < 400) return "redirect";
    const host = new URL(response.url).host;
    if (!officialDropiHost(`https://${host}`)) return "offhost";
    if (!response.ok) return null;
    const text = (await response.text()).slice(0, 8000);
    return JSON.parse(text) as unknown;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") return "timeout";
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export function authorizationHosts(body: unknown) {
  const hosts = new Set<string>();
  const record = body && typeof body === "object" ? (body as Record<string, unknown>) : null;
  const values = [record?.authorization_servers, record?.authorization_server, record?.issuer].flat();
  for (const value of values) {
    if (typeof value !== "string") continue;
    const host = officialDropiHost(value);
    if (host) hosts.add(host);
  }
  return [...hosts];
}
