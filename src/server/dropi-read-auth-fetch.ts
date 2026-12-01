import { DROPI_MCP_HOST, officialDropiHost } from "@/lib/dropi-provider";

const OFFICIAL_MCP = `https://${DROPI_MCP_HOST}/mcp`;
const OFFICIAL_HOST = DROPI_MCP_HOST;

export {
  authorizationHosts,
  fetchOfficialJson,
} from "@/server/dropi-read-auth-fetch-json";

export async function metadataUrlFromMcp() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(OFFICIAL_MCP, {
      method: "GET",
      redirect: "manual",
      cache: "no-store",
      signal: controller.signal,
      headers: { accept: "application/json" },
    });
    if (response.status >= 300 && response.status < 400) return null;
    const host = new URL(response.url).host;
    if (host !== OFFICIAL_HOST) return null;
    return metadataUrl(response.headers.get("www-authenticate"));
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function metadataUrl(header: string | null) {
  if (!header) return null;
  const match = header.match(/resource_metadata="([^"]+)"/i);
  const value = match?.[1];
  if (!value || !officialDropiHost(value)) return null;
  return value;
}
