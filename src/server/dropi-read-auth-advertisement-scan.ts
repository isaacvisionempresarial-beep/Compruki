import { DROPI_OAUTH_HOST, officialDropiHost } from "@/lib/dropi-provider";
import { authorizationHosts, fetchOfficialJson } from "@/server/dropi-read-auth-fetch";
import { advertisementMissingDocument, advertisementNamedHost, advertisementNoAuthServer, advertisementTimeout, advertisementUnusable } from "@/server/dropi-read-auth-advertisement-states";

export async function scanAdvertisementCandidates(candidates: string[]) {
  let sawDocument = false;
  for (const candidate of candidates) {
    const body = officialDropiHost(candidate) ? await fetchOfficialJson(candidate) : null;
    if (body === "timeout") return advertisementTimeout();
    if (body === "offhost" || body === "redirect") return advertisementUnusable();
    if (!body) continue;
    const hosts = authorizationHosts(body); sawDocument = true; if (hosts.length > 0) return advertisementNamedHost(hosts.includes(DROPI_OAUTH_HOST) ? DROPI_OAUTH_HOST : hosts[0]);
  }
  return sawDocument ? advertisementNoAuthServer() : advertisementMissingDocument();
}
