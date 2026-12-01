import { DROPI_MCP_HOST, DROPI_OAUTH_HOST, officialDropiHost } from "@/lib/dropi-provider";
import {
  authorizationHosts,
  fetchOfficialJson,
  metadataUrlFromMcp,
} from "@/server/dropi-read-auth-fetch";
import type { DropiAdvertisement } from "@/server/dropi-read-types";

export async function readAuthorizationAdvertisement(): Promise<DropiAdvertisement> {
  const headerUrl = await metadataUrlFromMcp();
  const candidates = [
    headerUrl,
    `https://${DROPI_MCP_HOST}/.well-known/oauth-protected-resource`,
    `https://${DROPI_MCP_HOST}/.well-known/oauth-protected-resource/mcp`,
  ].filter((value): value is string => Boolean(value));

  let sawDocument = false;
  for (const candidate of candidates) {
    if (!officialDropiHost(candidate)) continue;
    const body = await fetchOfficialJson(candidate);
    if (body === "timeout") {
      return {
        state: "sin_respuesta",
        detail: "El servidor oficial no contestó a tiempo. Conectar sigue bloqueado. La contraseña no se pide aquí.",
      };
    }
    if (body === "offhost" || body === "redirect") {
      return {
        state: "respuesta_no_usable",
        detail: "La respuesta salió del servidor oficial o redirigió. No la seguí. Conectar sigue bloqueado.",
      };
    }
    if (!body) continue;
    sawDocument = true;
    const hosts = authorizationHosts(body);
    if (hosts.length > 0) {
      const named = hosts.includes(DROPI_OAUTH_HOST) ? DROPI_OAUTH_HOST : hosts[0];
      return {
        state: "anuncia_autorizacion",
        detail: `Anuncia autorización en ${named}. Esta aplicación no está registrada: no hay client_id ni token. La contraseña no se pide aquí. El total guardado no cambió.`,
      };
    }
  }

  if (sawDocument) {
    return {
      state: "sin_documento",
      detail: "Contestó, pero no anunció un servidor de autorización en dropi.co. Conectar sigue bloqueado. La contraseña no se pide aquí.",
    };
  }
  return {
    state: "sin_documento",
    detail: "No publicó el documento de autorización. Conectar sigue bloqueado. La contraseña no se pide aquí. El total guardado no cambió.",
  };
}
