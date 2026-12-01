import type { DropiProbe } from "@/server/dropi-read-types";

const OFFICIAL_HOST = "mcp.dropi.co";

export function classifyDropiProbeResponse(response: Response, text: string): DropiProbe {
  const auth = (detail: string): DropiProbe => ({ state: "pide_autorizacion", detail });
  const unusable = (detail: string): DropiProbe => ({ state: "respuesta_no_usable", detail });
  const greeting = (detail: string): DropiProbe => ({ state: "saludo_sin_cuenta", detail });
  if (response.status >= 300 && response.status < 400) return auth("El servidor oficial redirige a la autorización. Esta aplicación no tiene sesión de la cuenta.");
  if (response.status === 401 || response.status === 403) return auth("El servidor oficial respondió que falta autorización. No hay órdenes ni productos.");
  if (!response.ok) return unusable(`El servidor oficial contestó ${response.status}. No es una consulta de la cuenta.`);
  if (new URL(response.url).host !== OFFICIAL_HOST) return unusable("La respuesta salió del servidor oficial. No se usa.");
  if (text.includes("mcp.dropi.co") && text.toLowerCase().includes("initialize") && text.includes("serverInfo")) {
    return greeting("Contestó el saludo. No autoriza la cuenta ni devuelve pedidos o productos. El total guardado no cambió.");
  }
  if (text.includes('"result"') || text.includes("serverInfo") || text.startsWith("event:")) {
    return greeting("Contestó el saludo MCP. Esta aplicación sigue sin autorización de la cuenta. El total guardado no cambió.");
  }
  return unusable("Contestó, pero no es una consulta de la cuenta. No hay pedidos ni productos. El total guardado no cambió.");
}
