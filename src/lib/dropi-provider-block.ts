import type { DropiCapabilityId } from "@/lib/dropi-provider-capabilities";

export { DROPI_CAPABILITIES, type DropiCapabilityId } from "@/lib/dropi-provider-capabilities";

export const DROPI_MCP_HOST = "mcp.dropi.co";
export const DROPI_OAUTH_HOST = "oauth.dropi.co";

export type DropiBlock = { capability: DropiCapabilityId; ok: false; reason: "sin_autorizacion"; detail: string };

export function blockedDropiAnswer(capability: DropiCapabilityId): DropiBlock {
  return {
    capability, ok: false, reason: "sin_autorizacion",
    detail:
      capability === "createOrder"
        ? "Dropi no está conectado. Bloqueada: no crea una orden ahí."
        : "Dropi no está conectado. Bloqueada: no se consulta y no se inventan datos.",
  };
}

/** Adaptador local. Ningún método llama a Dropi ni devuelve datos inventados. */
export const dropiAdapter = {
  searchProducts: () => blockedDropiAnswer("searchProducts"), getProduct: () => blockedDropiAnswer("getProduct"),
  getAvailability: () => blockedDropiAnswer("getAvailability"), quoteShipping: () => blockedDropiAnswer("quoteShipping"),
  createOrder: () => blockedDropiAnswer("createOrder"), getOrder: () => blockedDropiAnswer("getOrder"),
  listOrders: () => blockedDropiAnswer("listOrders"), getOrderStatuses: () => blockedDropiAnswer("getOrderStatuses"),
};
