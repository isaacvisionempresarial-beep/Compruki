import { DROPI_MCP_HOST, officialDropiHost } from "@/lib/dropi-provider";

export { authorizationHosts, fetchOfficialJson } from "@/server/dropi-read-auth-fetch-json";

export async function metadataUrlFromMcp() {
  const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(`https://${DROPI_MCP_HOST}/mcp`, { method: "GET", redirect: "manual", cache: "no-store", signal: controller.signal, headers: { accept: "application/json" } });
    if ((response.status >= 300 && response.status < 400) || new URL(response.url).host !== DROPI_MCP_HOST) return null;
    return metadataUrl(response.headers.get("www-authenticate"));
  } catch { return null; } finally { clearTimeout(timer); }
}

function metadataUrl(header: string | null) {
  const value = header?.match(/resource_metadata="([^"]+)"/i)?.[1];
  return value && officialDropiHost(value) ? value : null;
}
