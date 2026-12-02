import { DROPI_MCP_HOST } from "@/lib/dropi-provider";
const OFFICIAL_MCP = `https://${DROPI_MCP_HOST}/mcp`;
export function fetchOfficialInitialize(signal: AbortSignal): Promise<Response> {
  return fetch(OFFICIAL_MCP, {
    method: "POST", redirect: "manual", signal,
    headers: { accept: "application/json, text/event-stream", "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "compruki", version: "0.1.0" } } }),
  });
}
