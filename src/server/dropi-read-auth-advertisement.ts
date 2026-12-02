import { DROPI_MCP_HOST } from "@/lib/dropi-provider";
import { metadataUrlFromMcp } from "@/server/dropi-read-auth-fetch";
import type { DropiAdvertisement } from "@/server/dropi-read-types";
import { scanAdvertisementCandidates } from "@/server/dropi-read-auth-advertisement-scan";

export async function readAuthorizationAdvertisement(): Promise<DropiAdvertisement> {
  const headerUrl = await metadataUrlFromMcp(), wellKnown = `https://${DROPI_MCP_HOST}/.well-known/oauth-protected-resource`;
  const candidates = [headerUrl, wellKnown, `${wellKnown}/mcp`].filter((value): value is string => Boolean(value));
  return scanAdvertisementCandidates(candidates);
}
