import type { DropiProbe } from "@/server/dropi-read-types";

const OFFICIAL_HOST = "mcp.dropi.co";

export function classifyDropiProbeResponse(response: Response, text: string): DropiProbe {
  if (response.status >= 300 && response.status < 400) {
    return {
      state: "pide_autorizacion",
      detail: "El servidor oficial redirige a la autorización. Esta aplicación no tiene sesión de la cuenta.",
    };
  }
  if (response.status === 401 || response.status === 403) {
    return {
      state: "pide_autorizacion",
      detail: "El servidor oficial respondió que falta autorización. No hay órdenes ni productos.",
    };
  }
  if (!response.ok) {
    return {
      state: "respuesta_no_usable",
      detail: `El servidor oficial contestó ${response.status}. No es una consulta de la cuenta.`,
    };
  }

  const host = new URL(response.url).host;
  if (host !== OFFICIAL_HOST) {
    return {
      state: "respuesta_no_usable",
      detail: "La respuesta salió del servidor oficial. No se usa.",
    };
  }

  if (text.includes("mcp.dropi.co") && text.toLowerCase().includes("initialize") && text.includes("serverInfo")) {
    return {
      state: "saludo_sin_cuenta",
      detail: "Contestó el saludo. No autoriza la cuenta ni devuelve pedidos o productos. El total guardado no cambió.",
    };
  }
  if (text.includes('"result"') || text.includes("serverInfo") || text.startsWith("event:")) {
    return {
      state: "saludo_sin_cuenta",
      detail: "Contestó el saludo MCP. Esta aplicación sigue sin autorización de la cuenta. El total guardado no cambió.",
    };
  }
  return {
    state: "respuesta_no_usable",
    detail: "Contestó, pero no es una consulta de la cuenta. No hay pedidos ni productos. El total guardado no cambió.",
  };
}
