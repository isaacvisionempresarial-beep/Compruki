import { officialDropiHost } from "@/lib/dropi-provider";
export function authorizationHosts(body: unknown) {
  const record = body && typeof body === "object" ? (body as Record<string, unknown>) : null; const values = [record?.authorization_servers, record?.authorization_server, record?.issuer].flat();
  return [...new Set(values.map((value) => (typeof value === "string" ? officialDropiHost(value) : null)).filter((host): host is string => Boolean(host)))];
}
