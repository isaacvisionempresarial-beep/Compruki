import { DROPI_MCP_HOST, DROPI_OAUTH_HOST, officialDropiHost } from "@/lib/dropi-provider";
import { authorizationHosts, fetchOfficialJson, metadataUrlFromMcp } from "@/server/dropi-read-auth-fetch";
import type { DropiAdvertisement } from "@/server/dropi-read-types";
import { advertisementMissingDocument, advertisementNamedHost, advertisementNoAuthServer, advertisementTimeout, advertisementUnusable } from "@/server/dropi-read-auth-advertisement-states";

export async function readAuthorizationAdvertisement(): Promise<DropiAdvertisement> {
  const headerUrl = await metadataUrlFromMcp();
  const wellKnown = `https://${DROPI_MCP_HOST}/.well-known/oauth-protected-resource`;
  const candidates = [headerUrl, wellKnown, `${wellKnown}/mcp`].filter((value): value is string => Boolean(value));
  let sawDocument = false;
  for (const candidate of candidates) {
    if (!officialDropiHost(candidate)) continue;
    const body = await fetchOfficialJson(candidate);
    if (body === "timeout") return advertisementTimeout();
    if (body === "offhost" || body === "redirect") return advertisementUnusable();
    if (!body) continue;
    sawDocument = true;
    const hosts = authorizationHosts(body);
    if (hosts.length > 0) return advertisementNamedHost(hosts.includes(DROPI_OAUTH_HOST) ? DROPI_OAUTH_HOST : hosts[0]);
  }
  return sawDocument ? advertisementNoAuthServer() : advertisementMissingDocument();
}
